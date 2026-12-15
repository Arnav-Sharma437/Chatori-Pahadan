<?php

namespace App\Services;

use App\Models\Cart;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\StoreSetting;
use App\Models\User;
use App\Support\CartTotals;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CheckoutService
{
    public function __construct(private readonly InventoryService $inventory) {}

    public function place(Cart $cart, array $input, ?User $user): Order
    {
        return DB::transaction(function () use ($cart, $input, $user) {
            $cart->load(['items.variant.product', 'coupon']);

            if ($cart->items->isEmpty()) {
                abort(422, 'The cart is empty.');
            }

            foreach ($cart->items as $item) {
                $variant = $item->variant;
                $product = $variant?->product;

                if (! $variant || ! $product || ! $product->in_stock) {
                    abort(422, "{$item->product_name} is not available.");
                }

                $item->update([
                    'unit_price' => $variant->price,
                    'compare_at_price' => $variant->compare_at_price,
                    'product_name' => $product->name,
                    'product_slug' => $product->slug,
                    'image' => $product->image,
                    'weight' => $variant->weight,
                ]);
            }

            $cart->unsetRelation('items');
            $summary = CartTotals::summarize($cart->fresh(['items', 'coupon']));
            $settings = StoreSetting::current();
            $method = $input['payment_method'];

            if ($method === 'cod' && ! $settings->cod_enabled) {
                abort(422, 'Cash on delivery is not available.');
            }

            if ($method === 'prepaid' && ! $settings->prepaid_enabled) {
                abort(422, 'Online payment is not configured.');
            }

            if ($cart->coupon_code && $summary['coupon_code'] === null) {
                abort(422, $cart->coupon?->rejectionReason($summary['subtotal']) ?? 'That code is not active.');
            }

            $order = Order::create([
                'user_id' => $user?->id,
                'order_number' => $this->orderNumber(),
                'status' => 'pending',
                'customer_name' => $input['customer_name'],
                'customer_email' => $input['customer_email'],
                'customer_phone' => $input['customer_phone'],
                'shipping_line1' => $input['line1'],
                'shipping_line2' => $input['line2'] ?? null,
                'shipping_city' => $input['city'],
                'shipping_state' => $input['state'],
                'shipping_postal_code' => $input['postal_code'],
                'payment_method' => $input['payment_method'],
                'coupon_code' => $summary['coupon_code'],
                'subtotal' => $summary['subtotal'],
                'discount' => $summary['discount'],
                'shipping_amount' => $summary['shipping_amount'],
                'tax_amount' => $summary['tax_amount'],
                'total' => $summary['total'],
                'payment_status' => 'unpaid',
                'notes' => $input['notes'] ?? null,
            ]);

            foreach ($cart->items()->get() as $item) {
                $order->items()->create([
                    'product_id' => $item->product_id,
                    'product_name' => $item->product_name,
                    'product_slug' => $item->product_slug,
                    'image' => $item->image,
                    'weight' => $item->weight,
                    'unit_price' => $item->unit_price,
                    'compare_at_price' => $item->compare_at_price,
                    'quantity' => $item->quantity,
                    'line_total' => $item->unit_price * $item->quantity,
                ]);
            }

            $order->load('items');
            $this->inventory->reserve($order);

            if ($summary['coupon_code']) {
                Coupon::query()->where('code', $summary['coupon_code'])->first()?->claim();
            }

            $order->events()->create([
                'status' => 'pending',
                'note' => $method === 'prepaid'
                    ? 'Order placed. Prepaid payment has not been captured.'
                    : 'Order placed. Payment is due on delivery.',
            ]);

            $cart->items()->delete();
            $cart->update(['coupon_code' => null]);

            if ($method === 'prepaid') {
                if (strtolower((string) $settings->payment_provider) !== 'razorpay') {
                    abort(422, 'Online payment is not configured.');
                }

                $payload = app(RazorpayGateway::class)->createOrder($order, $settings);
                $order->update(['payment_reference' => $payload['order_id']]);
                $order->setAttribute('checkout_razorpay', $payload);
            }

            return $order->load(['items', 'events']);
        });
    }

    private function orderNumber(): string
    {
        do {
            $number = 'CP-'.now()->format('ymd').'-'.strtoupper(Str::random(4));
        } while (Order::where('order_number', $number)->exists());

        return $number;
    }
}
