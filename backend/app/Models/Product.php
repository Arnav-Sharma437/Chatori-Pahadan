<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\Request;

#[Fillable([
    'category_id',
    'slug',
    'name',
    'tagline',
    'description',
    'origin',
    'heat_level',
    'image',
    'video_url',
    'badge',
    'shelf_life',
    'tasting_notes',
    'ingredients',
    'highlights',
    'is_featured',
    'is_bestseller',
    'in_stock',
    'stock_quantity',
    'status',
    'sku',
    'featured_rank',
])]
class Product extends Model
{
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function variants(): HasMany
    {
        return $this->hasMany(ProductVariant::class)->orderBy('id');
    }

    public function images(): HasMany
    {
        return $this->hasMany(ProductImage::class)->orderBy('sort_order');
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(ProductReview::class);
    }

    public function scopeVisible(Builder $query): Builder
    {
        return $query->where('status', 'active')
            ->whereHas('category', fn (Builder $categoryQuery) => $categoryQuery->where('is_active', true));
    }

    public function scopeFiltered(Builder $query, Request $request): Builder
    {
        $category = $request->string('category')->trim()->toString();
        if ($category !== '' && strcasecmp($category, 'all') !== 0) {
            $query->whereHas('category', fn (Builder $categoryQuery) => $categoryQuery->where('slug', $category));
        }

        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        if ($request->boolean('bestseller')) {
            $query->where('is_bestseller', true);
        }

        $search = $request->string('q')->trim()->toString();
        if ($search !== '') {
            $query->where(function (Builder $searchQuery) use ($search) {
                $searchQuery->where('name', 'like', "%{$search}%")
                    ->orWhere('tagline', 'like', "%{$search}%");
            });
        }

        $query->withMin('variants', 'price');

        return match ($request->string('sort')->toString()) {
            'price-asc' => $query->orderBy('variants_min_price'),
            'price-desc' => $query->orderByDesc('variants_min_price'),
            'newest' => $query->latest(),
            default => $query->orderBy('featured_rank'),
        };
    }

    protected function casts(): array
    {
        return [
            'heat_level' => 'integer',
            'tasting_notes' => 'array',
            'ingredients' => 'array',
            'highlights' => 'array',
            'is_featured' => 'boolean',
            'is_bestseller' => 'boolean',
            'in_stock' => 'boolean',
            'stock_quantity' => 'integer',
            'featured_rank' => 'integer',
        ];
    }
}
