<?php

namespace App\Support;

use App\Models\Cart;
use App\Models\Coupon;

class CartTotals
{
    /**
     * Same reward steps as the storefront cart.
     * Shipping stays at 0 because the storefront shows a free-shipping banner
     * and does not add a delivery fee into the estimated total.
     */
    public const MILESTONES = [
        ['amount' => 999, 'label' => 'Free Gift'],
        ['amount' => 1200, 'label' => 'Free Shipping'],
        ['amount' => 1499, 'label' => '5% OFF'],
        ['amount' => 2499, 'label' => '8% OFF'],
    ];

    public static function summarize(Cart $cart): array
    {
        $cart->loadMissing(['items', 'coupon']);

        $subtotal = (int) $cart->items->sum(fn ($item) => $item->unit_price * $item->quantity);
        $compareTotal = (int) $cart->items->sum(
            fn ($item) => ($item->compare_at_price ?? $item->unit_price) * $item->quantity
        );

        $tierRate = $subtotal >= 2499 ? 0.08 : ($subtotal >= 1499 ? 0.05 : 0.0);
        $tierOff = (int) round($subtotal * $tierRate);
        $afterTier = $subtotal - $tierOff;

        $coupon = self::appliedCoupon($cart->coupon, $subtotal);
        $couponOff = 0;
        if ($coupon) {
            $couponOff = $coupon->type === 'percent'
                ? (int) round($afterTier * ($coupon->value / 100))
                : min($coupon->value, $afterTier);
        }

        $discount = $tierOff + $couponOff;
        $total = max(0, $subtotal - $discount);
        $next = collect(self::MILESTONES)->first(fn (array $milestone) => $subtotal < $milestone['amount']);

        return [
            'subtotal' => $subtotal,
            'compare_total' => $compareTotal,
            'tier_rate' => $tierRate,
            'tier_off' => $tierOff,
            'coupon_code' => $coupon?->code,
            'coupon_off' => $couponOff,
            'discount' => $discount,
            'shipping_amount' => 0,
            'free_gift' => $subtotal >= 999,
            'free_shipping' => $subtotal >= 1200,
            'total' => $total,
            'saved' => max(0, $compareTotal - $total),
            'milestones' => array_map(fn (array $milestone) => [
                'amount' => $milestone['amount'],
                'label' => $milestone['label'],
                'unlocked' => $subtotal >= $milestone['amount'],
            ], self::MILESTONES),
            'next_milestone' => $next ? [
                'amount' => $next['amount'],
                'label' => $next['label'],
                'remaining' => $next['amount'] - $subtotal,
            ] : null,
        ];
    }

    private static function appliedCoupon(?Coupon $coupon, int $subtotal): ?Coupon
    {
        if (! $coupon || ! $coupon->is_active || $subtotal < $coupon->min_subtotal) {
            return null;
        }

        return $coupon;
    }
}
