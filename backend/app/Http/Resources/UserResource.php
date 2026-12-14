<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'role' => $this->role,
            'orders_count' => $this->whenCounted('orders'),
            'orders_total' => $this->when(
                $this->orders_total !== null || $this->orders_sum_total !== null,
                (int) ($this->orders_total ?? $this->orders_sum_total)
            ),
            'addresses' => AddressResource::collection($this->whenLoaded('addresses')),
            'orders' => OrderResource::collection($this->whenLoaded('orders')),
        ];
    }
}
