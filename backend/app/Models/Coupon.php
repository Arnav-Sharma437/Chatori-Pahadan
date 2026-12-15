<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'code',
    'type',
    'value',
    'min_subtotal',
    'is_active',
    'starts_at',
    'expires_at',
    'usage_limit',
    'used_count',
])]
class Coupon extends Model
{
    protected function casts(): array
    {
        return [
            'value' => 'integer',
            'min_subtotal' => 'integer',
            'is_active' => 'boolean',
            'starts_at' => 'datetime',
            'expires_at' => 'datetime',
            'usage_limit' => 'integer',
            'used_count' => 'integer',
        ];
    }

    public function rejectionReason(int $subtotal): ?string
    {
        if (! $this->is_active || ($this->starts_at && $this->starts_at->isFuture())) {
            return 'That code is not active.';
        }

        if ($this->expires_at && $this->expires_at->isPast()) {
            return 'That code has expired.';
        }

        if ($subtotal < $this->min_subtotal) {
            return 'This order is below the minimum for that code.';
        }

        if ($this->usage_limit !== null && $this->used_count >= $this->usage_limit) {
            return 'That code has reached its usage limit.';
        }

        return null;
    }

    public function discountFor(int $amount): int
    {
        if ($this->type === 'percent') {
            return (int) round($amount * (min(100, $this->value) / 100));
        }

        return min($this->value, $amount);
    }

    public function claim(): void
    {
        $locked = static::query()->whereKey($this->id)->lockForUpdate()->first();

        if (! $locked || $locked->rejectionReason(PHP_INT_MAX)) {
            abort(422, $locked?->rejectionReason(PHP_INT_MAX) ?? 'That code is not active.');
        }

        $locked->increment('used_count');
        $this->used_count = $locked->used_count;
    }

    public function release(): void
    {
        $locked = static::query()->whereKey($this->id)->lockForUpdate()->first();

        if ($locked && $locked->used_count > 0) {
            $locked->decrement('used_count');
        }
    }
}
