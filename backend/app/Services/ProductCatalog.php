<?php

namespace App\Services;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class ProductCatalog
{
    public function rules(?Product $product = null): array
    {
        return [
            'category_slug' => ['required', 'string', 'exists:categories,slug'],
            'slug' => ['required', 'string', 'max:255', Rule::unique('products', 'slug')->ignore($product)],
            'sku' => ['nullable', 'string', 'max:100', Rule::unique('products', 'sku')->ignore($product)],
            'name' => ['required', 'string', 'max:255'],
            'tagline' => ['nullable', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'origin' => ['nullable', 'string', 'max:255'],
            'heat_level' => ['nullable', 'integer', 'between:0,3'],
            'image' => ['required', 'string', 'max:2048'],
            'video_url' => ['nullable', 'string', 'max:2048'],
            'stock_quantity' => ['sometimes', 'integer', 'min:0'],
            'status' => ['sometimes', Rule::in(['active', 'draft'])],
            'badge' => ['nullable', 'string', 'max:255'],
            'shelf_life' => ['nullable', 'string', 'max:255'],
            'tasting_notes' => ['sometimes', 'array'],
            'tasting_notes.*' => ['string'],
            'ingredients' => ['sometimes', 'array'],
            'ingredients.*' => ['string'],
            'highlights' => ['sometimes', 'array'],
            'highlights.*' => ['string'],
            'is_featured' => ['sometimes', 'boolean'],
            'is_bestseller' => ['sometimes', 'boolean'],
            'in_stock' => ['sometimes', 'boolean'],
            'featured_rank' => ['sometimes', 'integer', 'min:0'],
            'gallery_images' => ['sometimes', 'array'],
            'gallery_images.*' => ['string', 'max:2048'],
            'variants' => ['required', 'array', 'min:1'],
            'variants.*.weight' => ['required', 'string', 'max:50'],
            'variants.*.price' => ['required', 'integer', 'min:0'],
            'variants.*.compare_at_price' => ['nullable', 'integer', 'min:0'],
        ];
    }

    public function sync(array $data, ?Product $product = null): Product
    {
        return DB::transaction(function () use ($data, $product) {
            $category = Category::where('slug', $data['category_slug'])->firstOrFail();

            $status = $data['status'] ?? 'active';
            $stock = (int) ($data['stock_quantity'] ?? 0);

            $payload = [
                'category_id' => $category->id,
                'slug' => $data['slug'],
                'sku' => $data['sku'] ?? null,
                'name' => $data['name'],
                'tagline' => $data['tagline'] ?? $data['name'],
                'description' => $data['description'],
                'origin' => $data['origin'] ?? 'Himachal Pradesh',
                'heat_level' => $data['heat_level'] ?? 0,
                'image' => $data['image'],
                'video_url' => $data['video_url'] ?? null,
                'badge' => $data['badge'] ?? null,
                'shelf_life' => $data['shelf_life'] ?? null,
                'tasting_notes' => array_values($data['tasting_notes'] ?? []),
                'ingredients' => array_values($data['ingredients'] ?? []),
                'highlights' => array_values($data['highlights'] ?? []),
                'is_featured' => (bool) ($data['is_featured'] ?? false),
                'is_bestseller' => (bool) ($data['is_bestseller'] ?? false),
                'stock_quantity' => $stock,
                'status' => $status,
                'in_stock' => $status === 'active' && $stock > 0,
                'featured_rank' => (int) ($data['featured_rank'] ?? 0),
            ];

            if ($product) {
                $product->update($payload);
            } else {
                $product = Product::create($payload);
            }

            $product->variants()->delete();
            foreach (array_values($data['variants']) as $index => $variant) {
                $product->variants()->create([
                    'weight' => $variant['weight'],
                    'price' => $variant['price'],
                    'compare_at_price' => $variant['compare_at_price'] ?? null,
                    'is_default' => $index === 0,
                ]);
            }

            $images = $data['gallery_images'] ?? [$data['image']];
            $product->images()->delete();
            foreach (array_values($images) as $index => $url) {
                $product->images()->create([
                    'url' => $url,
                    'sort_order' => $index,
                ]);
            }

            return $product->load(['category', 'variants', 'images', 'reviews']);
        });
    }

    public function duplicate(Product $product): Product
    {
        return DB::transaction(function () use ($product) {
            $product->load(['variants', 'images']);
            $copy = $product->replicate();
            $copy->name = $product->name.' copy';
            $copy->slug = $this->uniqueValue('slug', $product->slug.'-copy');
            $copy->sku = $this->uniqueValue('sku', ($product->sku ?: 'SKU-'.$product->id).'-COPY');
            $copy->save();

            foreach ($product->variants as $variant) {
                $copy->variants()->create($variant->only(['weight', 'price', 'compare_at_price', 'is_default']));
            }

            foreach ($product->images as $image) {
                $copy->images()->create($image->only(['url', 'sort_order']));
            }

            return $copy->load(['category', 'variants', 'images', 'reviews']);
        });
    }

    private function uniqueValue(string $column, string $base): string
    {
        $value = $base;
        $suffix = 2;

        while (Product::query()->where($column, $value)->exists()) {
            $value = $base.'-'.$suffix;
            $suffix++;
        }

        return $value;
    }
}
