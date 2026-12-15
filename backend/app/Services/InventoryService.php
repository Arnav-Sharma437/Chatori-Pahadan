<?php

namespace App\Services;

use App\Models\Coupon;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Support\Facades\DB;

class InventoryService
{
    public function reserve(Order $order): void
    {
        foreach ($order->items as $item) {
            if (! $item->product_id) {
                continue;
            }

            $product = Product::query()->whereKey($item->product_id)->lockForUpdate()->first();

            if (! $product || $product->status !== 'active' || ! $product->in_stock) {
                abort(422, "{$item->product_name} is not available.");
            }

            if ($product->stock_quantity < $item->quantity) {
                abort(422, "{$item->product_name} does not have enough stock.");
            }

            $product->stock_quantity -= $item->quantity;
            $product->in_stock = $product->stock_quantity > 0;
            $product->save();
        }
    }

    public function restore(Order $order): void
    {
        foreach ($order->items as $item) {
            if (! $item->product_id) {
                continue;
            }

            $product = Product::query()->whereKey($item->product_id)->lockForUpdate()->first();

            if (! $product) {
                continue;
            }

            $product->stock_quantity += $item->quantity;
            if ($product->status === 'active' && $product->stock_quantity > 0) {
                $product->in_stock = true;
            }
            $product->save();
        }
    }

    public function transition(Order $order, array $changes): Order
    {
        return DB::transaction(function () use ($order, $changes) {
            $order->load('items');
            $previous = $order->status;
            $next = $changes['status'] ?? $previous;

            if ($previous !== 'cancelled' && $next === 'cancelled') {
                $this->restore($order);
                $this->coupon($order)?->release();
            }

            if ($previous === 'cancelled' && $next !== 'cancelled') {
                $this->reserve($order);
                $coupon = $this->coupon($order);
                if ($coupon) {
                    if ($coupon->rejectionReason($order->subtotal)) {
                        abort(422, $coupon->rejectionReason($order->subtotal));
                    }
                    $coupon->claim();
                }
            }

            $order->fill($changes);
            $order->save();

            $notes = [];
            if ($previous !== $order->status) {
                $notes[] = "Status changed from {$previous} to {$order->status}.";
            }
            if (array_key_exists('tracking_number', $changes) && $changes['tracking_number']) {
                $notes[] = 'Tracking number saved.';
            }
            if (array_key_exists('courier', $changes) && $changes['courier']) {
                $notes[] = 'Courier saved.';
            }

            $order->events()->create([
                'status' => $order->status,
                'note' => $notes === [] ? 'Order details updated.' : implode(' ', $notes),
            ]);

            return $order->load(['items', 'events']);
        });
    }

    private function coupon(Order $order): ?Coupon
    {
        if (! $order->coupon_code) {
            return null;
        }

        return Coupon::query()->where('code', $order->coupon_code)->first();
    }
}
