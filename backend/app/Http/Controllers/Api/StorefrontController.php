<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\HomepageBlock;
use App\Models\HomepageSection;
use App\Models\StoreSetting;
use Illuminate\Http\Request;

class StorefrontController extends Controller
{
    public function show(): array
    {
        $coupon = Coupon::query()->where('is_active', true)->orderBy('code')->get()
            ->first(fn (Coupon $coupon) => $coupon->rejectionReason(PHP_INT_MAX) === null);

        return [
            'settings' => StoreSetting::current()->publicPayload(),
            'banners' => Banner::query()
                ->where('is_visible', true)
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Banner $banner) => [
                    'id' => $banner->id,
                    'placement' => $banner->placement,
                    'heading' => $banner->heading,
                    'subtitle' => $banner->subtitle,
                    'description' => $banner->description,
                    'cta_text' => $banner->cta_text,
                    'cta_link' => $banner->cta_link,
                    'desktop_image' => $banner->desktop_image,
                    'mobile_image' => $banner->mobile_image,
                    'sort_order' => $banner->sort_order,
                ])
                ->values(),
            'sections' => HomepageSection::query()
                ->orderBy('sort_order')
                ->get(['key', 'label', 'title', 'description', 'sort_order', 'is_visible']),
            'blocks' => HomepageBlock::query()
                ->where('is_visible', true)
                ->orderBy('sort_order')
                ->get(['id', 'title', 'description', 'image', 'cta_text', 'cta_link', 'sort_order']),
            'featured_categories' => Category::query()
                ->where('is_active', true)
                ->where('is_featured', true)
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Category $category) => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'slug' => $category->slug,
                    'image' => $category->image,
                    'description' => $category->description,
                ])
                ->values(),
            'offer' => $coupon ? [
                'code' => $coupon->code,
                'type' => $coupon->type,
                'value' => $coupon->value,
            ] : null,
        ];
    }

    public function quoteCoupon(Request $request): array
    {
        $data = $request->validate([
            'code' => ['required', 'string', 'max:50'],
            'subtotal' => ['required', 'integer', 'min:0'],
        ]);

        $coupon = Coupon::query()->where('code', strtoupper($data['code']))->first();

        if (! $coupon || $coupon->rejectionReason($data['subtotal'])) {
            abort(422, $coupon?->rejectionReason($data['subtotal']) ?? 'That code is not active.');
        }

        $tierRate = $data['subtotal'] >= 2499 ? 0.08 : ($data['subtotal'] >= 1499 ? 0.05 : 0.0);
        $afterTier = $data['subtotal'] - (int) round($data['subtotal'] * $tierRate);
        $settings = StoreSetting::current();

        return [
            'code' => $coupon->code,
            'type' => $coupon->type,
            'value' => $coupon->value,
            'discount' => $coupon->discountFor($afterTier),
            'label' => $coupon->type === 'percent' ? "{$coupon->value}% off" : '₹'.$coupon->value.' off',
            'shipping_amount' => $data['subtotal'] >= $settings->free_shipping_threshold ? 0 : $settings->shipping_charge,
            'free_shipping_threshold' => $settings->free_shipping_threshold,
        ];
    }
}
