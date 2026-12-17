<?php

use App\Models\Product;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        $defaults = [
            'tasting_notes' => [
                'Bold & Spicy',
                'Sun-Cured',
                'Kachi Ghani Mustard',
                'Traditional Spice',
                'No Artificial Preservatives',
            ],
            'ingredients' => [
                'Raw Mountain Produce',
                'Cold-Pressed Mustard Oil',
                'Red Chillies',
                'Fenugreek & Fennel',
                'Rock Salt',
            ],
            'highlights' => [
                '21-day natural Himalayan sun-curing',
                '100% cold-pressed Kachi Ghani mustard oil',
                'Zero synthetic vinegar or artificial preservatives',
                'Hand-packed in reusable, cushioned glass jars',
                'Small-batch from Himachal kitchens',
            ],
        ];

        Product::query()->each(function (Product $product) use ($defaults) {
            foreach ($defaults as $field => $values) {
                $current = $product->{$field};
                if (! is_array($current) || count(array_filter($current, fn ($item) => trim((string) $item) !== '')) === 0) {
                    $product->{$field} = $values;
                }
            }

            if ($product->isDirty()) {
                $product->save();
            }
        });
    }

    public function down(): void
    {
        // Starter copy stays with the product. Editors can change it from the dashboard.
    }
};
