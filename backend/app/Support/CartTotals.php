<?php

namespace App\Support;

use App\Models\Cart;
use App\Models\Coupon;
use App\Models\StoreSetting;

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

        $settings = StoreSetting::current();
        $coupon = self::appliedCoupon($cart->coupon, $subtotal);
        $couponOff = $coupon ? $coupon->discountFor($afterTier) : 0;

        $discount = $tierOff + $couponOff;
        $merchandise = max(0, $subtotal - $discount);
        $shipping = $subtotal >= $settings->free_shipping_threshold ? 0 : $settings->shipping_charge;
        $tax = $settings->tax_inclusive || $settings->tax_rate === 0
            ? 0
            : (int) round(($merchandise + $shipping) * ($settings->tax_rate / 100));
        $total = $merchandise + $shipping + $tax;
        $next = collect(self::MILESTONES)->first(fn (array $milestone) => $subtotal < $milestone['amount']);

        return [
            'subtotal' => $subtotal,
            'compare_total' => $compareTotal,
            'tier_rate' => $tierRate,
            'tier_off' => $tierOff,
            'coupon_code' => $coupon?->code,
            'coupon_off' => $couponOff,
            'discount' => $discount,
            'shipping_amount' => $shipping,
            'tax_amount' => $tax,
            'free_gift' => $subtotal >= 999,
            'free_shipping' => $subtotal >= $settings->free_shipping_threshold,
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
        if (! $coupon || $coupon->rejectionReason($subtotal)) {
            return null;
        }

        return $coupon;
    }
}
