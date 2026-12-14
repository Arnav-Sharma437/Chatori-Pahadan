<?php

namespace App\Http\Resources;

use App\Support\CartTotals;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CartResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $this->resource->loadMissing(['items', 'coupon']);

        return [
            'token' => $this->token,
            'items' => $this->items->map(fn ($item) => [
                'id' => $item->id,
                'product_id' => $item->product_id,
                'slug' => $item->product_slug,
                'name' => $item->product_name,
                'image' => $item->image,
                'weight' => $item->weight,
                'price' => $item->unit_price,
                'compare_at_price' => $item->compare_at_price,
                'quantity' => $item->quantity,
                'line_total' => $item->unit_price * $item->quantity,
            ])->values(),
            'summary' => CartTotals::summarize($this->resource),
        ];
    }
}
