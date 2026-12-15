<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CartResource;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Coupon;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CartController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $cart = Cart::create([
            'user_id' => ($request->user() ?? auth('sanctum')->user())?->id,
        ]);

        return (new CartResource($cart))->response()->setStatusCode(201);
    }

    public function show(Cart $cart): CartResource
    {
        return new CartResource($cart);
    }

    public function storeItem(Request $request, Cart $cart): CartResource
    {
        $data = $request->validate([
            'slug' => ['required', 'string'],
            'weight' => ['required', 'string'],
            'quantity' => ['sometimes', 'integer', 'min:1', 'max:20'],
        ]);

        $product = Product::query()
            ->where('slug', $data['slug'])
            ->where('in_stock', true)
            ->firstOrFail();

        $variant = $product->variants()->where('weight', $data['weight'])->firstOrFail();
        $quantity = $data['quantity'] ?? 1;

        $item = $cart->items()->firstOrNew([
            'product_variant_id' => $variant->id,
        ]);

        $item->fill([
            'product_id' => $product->id,
            'product_name' => $product->name,
            'product_slug' => $product->slug,
            'image' => $product->image,
            'weight' => $variant->weight,
            'unit_price' => $variant->price,
            'compare_at_price' => $variant->compare_at_price,
            'quantity' => min(20, ($item->exists ? $item->quantity : 0) + $quantity),
        ]);
        $item->save();

        $actor = $request->user() ?? auth('sanctum')->user();
        if ($actor && $cart->user_id === null) {
            $cart->update(['user_id' => $actor->id]);
        }

        return new CartResource($cart->refresh());
    }

    public function updateItem(Request $request, Cart $cart, CartItem $item): CartResource
    {
        abort_unless($item->cart_id === $cart->id, 404);

        $data = $request->validate([
            'quantity' => ['required', 'integer', 'min:0', 'max:20'],
        ]);

        if ($data['quantity'] === 0) {
            $item->delete();
        } else {
            $item->update(['quantity' => $data['quantity']]);
        }

        return new CartResource($cart->refresh());
    }

    public function destroyItem(Cart $cart, CartItem $item): CartResource
    {
        abort_unless($item->cart_id === $cart->id, 404);
        $item->delete();

        return new CartResource($cart->refresh());
    }

    public function applyCoupon(Request $request, Cart $cart): CartResource
    {
        $data = $request->validate([
            'code' => ['required', 'string', 'max:50'],
        ]);

        $coupon = Coupon::query()
            ->where('code', strtoupper($data['code']))
            ->first();

        if (! $coupon) {
            abort(422, 'That code is not active.');
        }

        $subtotal = (int) $cart->items->sum(fn ($item) => $item->unit_price * $item->quantity);
        if ($reason = $coupon->rejectionReason($subtotal)) {
            abort(422, $reason);
        }

        $cart->update(['coupon_code' => $coupon->code]);

        return new CartResource($cart->refresh());
    }

    public function removeCoupon(Cart $cart): CartResource
    {
        $cart->update(['coupon_code' => null]);

        return new CartResource($cart->refresh());
    }
}
