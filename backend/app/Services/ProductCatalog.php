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
            'name' => ['required', 'string', 'max:255'],
            'tagline' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'origin' => ['required', 'string', 'max:255'],
            'heat_level' => ['required', 'integer', 'between:0,3'],
            'image' => ['required', 'string', 'max:255'],
            'badge' => ['nullable', 'string', 'max:255'],
            'shelf_life' => ['nullable', 'string', 'max:255'],
            'tasting_notes' => ['required', 'array', 'min:1'],
            'tasting_notes.*' => ['string'],
            'ingredients' => ['required', 'array', 'min:1'],
            'ingredients.*' => ['string'],
            'highlights' => ['required', 'array', 'min:1'],
            'highlights.*' => ['string'],
            'is_featured' => ['sometimes', 'boolean'],
            'is_bestseller' => ['sometimes', 'boolean'],
            'in_stock' => ['sometimes', 'boolean'],
            'featured_rank' => ['sometimes', 'integer', 'min:0'],
            'gallery_images' => ['sometimes', 'array'],
            'gallery_images.*' => ['string', 'max:255'],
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

            $payload = [
                'category_id' => $category->id,
                'slug' => $data['slug'],
                'name' => $data['name'],
                'tagline' => $data['tagline'],
                'description' => $data['description'],
                'origin' => $data['origin'],
                'heat_level' => $data['heat_level'],
                'image' => $data['image'],
                'badge' => $data['badge'] ?? null,
                'shelf_life' => $data['shelf_life'] ?? null,
                'tasting_notes' => array_values($data['tasting_notes']),
                'ingredients' => array_values($data['ingredients']),
                'highlights' => array_values($data['highlights']),
                'is_featured' => (bool) ($data['is_featured'] ?? false),
                'is_bestseller' => (bool) ($data['is_bestseller'] ?? false),
                'in_stock' => (bool) ($data['in_stock'] ?? true),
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
}
