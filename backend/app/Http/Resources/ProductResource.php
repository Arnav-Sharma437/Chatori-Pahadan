<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $default = $this->variants->firstWhere('is_default', true) ?? $this->variants->first();

        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'sku' => $this->sku,
            'name' => $this->name,
            'tagline' => $this->tagline,
            'description' => $this->description,
            'origin' => $this->origin,
            'heat_level' => $this->heat_level,
            'image' => $this->image,
            'video_url' => $this->video_url,
            'badge' => $this->badge,
            'shelf_life' => $this->shelf_life,
            'tasting_notes' => $this->tasting_notes ?? [],
            'ingredients' => $this->ingredients ?? [],
            'highlights' => $this->highlights ?? [],
            'is_featured' => $this->is_featured,
            'is_bestseller' => $this->is_bestseller,
            'in_stock' => $this->in_stock,
            'stock_quantity' => $this->stock_quantity,
            'status' => $this->status,
            'featured_rank' => $this->featured_rank,
            'price' => $default?->price,
            'compare_at_price' => $default?->compare_at_price,
            'weight' => $default?->weight,
            'category' => $this->category ? [
                'name' => $this->category->name,
                'slug' => $this->category->slug,
            ] : null,
            'variants' => $this->variants->map(fn ($variant) => [
                'id' => $variant->id,
                'weight' => $variant->weight,
                'price' => $variant->price,
                'compare_at_price' => $variant->compare_at_price,
                'is_default' => $variant->is_default,
            ])->values(),
            'gallery_images' => $this->images->pluck('url')->values(),
            'reviews' => $this->whenLoaded('reviews', fn () => $this->reviews->map(fn ($review) => [
                'id' => $review->id,
                'author' => $review->author,
                'location' => $review->location,
                'rating' => $review->rating,
                'weight_purchased' => $review->weight_purchased,
                'reviewed_label' => $review->reviewed_label,
                'comment' => $review->comment,
            ])->values()),
        ];
    }
}
