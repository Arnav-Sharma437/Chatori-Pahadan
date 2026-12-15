<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'placement',
    'heading',
    'subtitle',
    'description',
    'cta_text',
    'cta_link',
    'desktop_image',
    'mobile_image',
    'sort_order',
    'is_visible',
])]
class Banner extends Model
{
    public const PLACEMENTS = ['hero', 'campaign'];

    protected function casts(): array
    {
        return [
            'sort_order' => 'integer',
            'is_visible' => 'boolean',
        ];
    }
}
