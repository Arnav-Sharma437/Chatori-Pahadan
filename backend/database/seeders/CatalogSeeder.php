<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Coupon;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;

class CatalogSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => env('ADMIN_EMAIL', 'admin@himswad.local')],
            [
                'name' => env('ADMIN_NAME', 'HimSwad Admin'),
                'password' => env('ADMIN_PASSWORD', 'password'),
                'role' => 'admin',
                'email_verified_at' => now(),
            ]
        );

        Coupon::updateOrCreate(
            ['code' => 'PAHADI10'],
            ['type' => 'percent', 'value' => 10, 'min_subtotal' => 0, 'is_active' => true]
        );

        $categories = [
            ['name' => 'Pickles', 'slug' => 'pickles', 'subtitle' => 'Sun-cured mountain mango pickle', 'accent' => 'chilli', 'sort_order' => 1],
            ['name' => 'Desi Ghee', 'slug' => 'desi-ghee', 'subtitle' => 'Cultured Pahadi pantry pairs', 'accent' => 'mustard', 'sort_order' => 2],
            ['name' => 'Mushrooms', 'slug' => 'mushrooms', 'subtitle' => 'Wild mountain spice batches', 'accent' => 'forest', 'sort_order' => 3],
            ['name' => 'Pahadi Specials', 'slug' => 'pahadi-specials', 'subtitle' => 'Orchard preserves and limited harvests', 'accent' => 'mustard', 'sort_order' => 4],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(['slug' => $category['slug']], $category);
        }

        foreach ($this->products() as $data) {
            $category = Category::where('slug', $data['category_slug'])->firstOrFail();
            $product = Product::updateOrCreate(
                ['slug' => $data['slug']],
                [
                    'category_id' => $category->id,
                    'name' => $data['name'],
                    'tagline' => $data['tagline'],
                    'description' => $data['description'],
                    'origin' => $data['origin'],
                    'heat_level' => $data['heat_level'],
                    'image' => $data['image'],
                    'badge' => $data['badge'],
                    'shelf_life' => $data['shelf_life'],
                    'tasting_notes' => $data['tasting_notes'],
                    'ingredients' => $data['ingredients'],
                    'highlights' => $data['highlights'],
                    'is_featured' => $data['is_featured'],
                    'is_bestseller' => $data['is_bestseller'],
                    'in_stock' => true,
                    'featured_rank' => $data['featured_rank'],
                ]
            );

            $product->variants()->delete();
            foreach ($data['variants'] as $index => $variant) {
                $product->variants()->create([
                    'weight' => $variant['weight'],
                    'price' => $variant['price'],
                    'compare_at_price' => $variant['compare_at_price'],
                    'is_default' => $index === 0,
                ]);
            }

            $product->images()->delete();
            foreach ($data['gallery'] as $index => $url) {
                $product->images()->create(['url' => $url, 'sort_order' => $index]);
            }

            if ($product->reviews()->doesntExist()) {
                foreach ($this->reviews() as $review) {
                    $product->reviews()->create($review);
                }
            }
        }
    }

    private function reviews(): array
    {
        return [
            [
                'author' => 'Meera Thakur',
                'location' => 'Chandigarh',
                'rating' => 5,
                'weight_purchased' => '500g',
                'reviewed_label' => '2 weeks ago',
                'comment' => 'Pure Pahadi taste. The jars taste completely homemade.',
            ],
            [
                'author' => 'Rohan Malhotra',
                'location' => 'New Delhi',
                'rating' => 5,
                'weight_purchased' => '250g',
                'reviewed_label' => '1 month ago',
                'comment' => 'Ordered one jar to try and immediately came back for a larger pack.',
            ],
            [
                'author' => 'Ananya Verma',
                'location' => 'Bengaluru',
                'rating' => 5,
                'weight_purchased' => '500g',
                'reviewed_label' => '1 month ago',
                'comment' => 'Packaging was leak-proof. It pairs well with parathas and everyday meals.',
            ],
        ];
    }

    private function products(): array
    {
        $pickleHighlights = [
            '21-day natural Himalayan sun-curing',
            '100% cold-pressed Kachi Ghani mustard oil',
            'Zero synthetic vinegar or artificial preservatives',
            'Hand-packed in reusable glass jars',
        ];

        return [
            $this->jar(
                'mango-pickle-and-spices',
                'Mango Pickle & Spices',
                'Traditional recipe with bold & spicy Pahadi flavour',
                'Hand-cut mountain raw mangoes slow-cured under Kangra winter sun with roasted fenugreek, fennel, red chillies, and cold-pressed kachi ghani mustard oil.',
                'pickles',
                'Kangra Valley, 1,450m',
                3,
                '/images/himswad-mango-pickle.jpg',
                'Signature Batch',
                '12 Months',
                ['Bold & Spicy', 'Sun-Cured Mango', 'Kachi Ghani Mustard'],
                ['Raw Mountain Mango', 'Cold-Pressed Mustard Oil', 'Red Chillies', 'Fenugreek & Fennel', 'Rock Salt'],
                $pickleHighlights,
                true,
                true,
                1,
                [
                    ['weight' => '250g', 'price' => 349, 'compare_at_price' => 399],
                    ['weight' => '500g', 'price' => 649, 'compare_at_price' => 749],
                    ['weight' => '1kg', 'price' => 1199, 'compare_at_price' => 1399],
                ],
            ),
            $this->jar(
                'blood-orange-and-cardamom',
                'Blood Orange & Cardamom',
                'Artisan fruit preserve with bold tangy flavour',
                'Sun-ripened Himalayan blood oranges simmered slowly in small batches with crushed green cardamom pods for a bright, tangy artisan preserve.',
                'pahadi-specials',
                'Kullu Orchards, 1,280m',
                0,
                '/images/himswad-blood-orange.jpg',
                'Bestseller',
                '9 Months',
                ['Bold Tangy Citrus', 'Green Cardamom', 'Orchard Zest'],
                ['Himalayan Blood Oranges', 'Green Cardamom', 'Raw Cane Sugar', 'Citrus Zest'],
                [
                    'Made from fresh winter-harvested blood oranges',
                    'Infused with aromatic whole green cardamom',
                    'Zero artificial pectin or synthetic colours',
                    'Perfect on toast, parathas and cheese boards',
                ],
                true,
                true,
                2,
                [
                    ['weight' => '250g', 'price' => 379, 'compare_at_price' => 429],
                    ['weight' => '500g', 'price' => 699, 'compare_at_price' => 799],
                    ['weight' => '1kg', 'price' => 1299, 'compare_at_price' => 1449],
                ],
            ),
            $this->jar(
                'mango-pickle-and-spices-fiery-reserve',
                'Mango Pickle & Spices (Red Reserve)',
                'Traditional recipe cured in fiery Kangra red chillies',
                'Our traditional Mango Pickle & Spices aged longer with sun-dried Kangra red chillies and heirloom garlic for deep, fiery warmth.',
                'pickles',
                'Palampur, 1,472m',
                3,
                '/images/himswad-mango-red.jpg',
                'Fiery Reserve',
                '12 Months',
                ['Extra Bold Heat', 'Traditional Spice', 'Mustard Oil'],
                ['Raw Orchard Mango', 'Kangra Red Chillies', 'Mustard Oil', 'Garlic & Spices'],
                $pickleHighlights,
                true,
                true,
                3,
                [
                    ['weight' => '250g', 'price' => 399, 'compare_at_price' => 449],
                    ['weight' => '500g', 'price' => 729, 'compare_at_price' => 829],
                    ['weight' => '1kg', 'price' => 1349, 'compare_at_price' => 1499],
                ],
            ),
            $this->jar(
                'pahadi-badri-cow-bilona-desi-ghee',
                'Blood Orange & Cardamom (Ghee Pair)',
                'Artisan fruit preserve paired for morning parathas and desi ghee',
                'Small-batch Blood Orange & Cardamom preserve crafted to pair with hot mountain parathas and cultured Pahadi ghee.',
                'desi-ghee',
                'Chamba Pastures, 2,200m',
                0,
                '/images/himswad-blood-orange.jpg',
                'Small Batch',
                '9 Months',
                ['Tangy Citrus', 'Cardamom', 'Rich Finish'],
                ['Blood Oranges', 'Cardamom', 'Himalayan Pantry Pair'],
                $pickleHighlights,
                false,
                false,
                4,
                [
                    ['weight' => '250g', 'price' => 899, 'compare_at_price' => 999],
                    ['weight' => '500g', 'price' => 1699, 'compare_at_price' => 1849],
                    ['weight' => '1kg', 'price' => 3199, 'compare_at_price' => 3499],
                ],
            ),
            $this->jar(
                'wild-himalayan-guchhi-morel-mushrooms',
                'Mango Pickle & Spices (Mountain Forage)',
                'Traditional HimSwad spice blend with wild mountain notes',
                'Crafted in Tirthan Valley using traditional stone-ground spices and cold-pressed mustard oil for deep savoury warmth.',
                'mushrooms',
                'Tirthan Forests, 2,600m',
                2,
                '/images/himswad-mango-pickle.jpg',
                'Rare Forage',
                '12 Months',
                ['Earthy Spice', 'Bold Mango', 'Mustard Oil'],
                ['Raw Mango', 'Mountain Spices', 'Kachi Ghani Mustard Oil'],
                $pickleHighlights,
                true,
                false,
                5,
                [
                    ['weight' => '250g', 'price' => 449, 'compare_at_price' => 499],
                    ['weight' => '500g', 'price' => 849, 'compare_at_price' => 949],
                    ['weight' => '1kg', 'price' => 1599, 'compare_at_price' => 1749],
                ],
            ),
            $this->jar(
                'blood-orange-cardamom-special',
                'Blood Orange & Cardamom (Special)',
                'Bold tangy fruit preserve crafted in Kinnaur',
                'Limited-harvest Blood Orange & Cardamom preserve slow-simmered in brass kadhais for vibrant citrus depth.',
                'pahadi-specials',
                'Kinnaur, 2,300m',
                0,
                '/images/himswad-blood-orange.jpg',
                'Limited Harvest',
                '9 Months',
                ['Blood Orange', 'Green Cardamom', 'Bright Tang'],
                ['Blood Oranges', 'Cardamom', 'Cane Sugar'],
                $pickleHighlights,
                true,
                false,
                6,
                [
                    ['weight' => '250g', 'price' => 429, 'compare_at_price' => 479],
                    ['weight' => '500g', 'price' => 799, 'compare_at_price' => 899],
                    ['weight' => '1kg', 'price' => 1499, 'compare_at_price' => 1649],
                ],
            ),
            $this->jar(
                'blood-orange-cardamom-reserve',
                'Blood Orange & Cardamom (Reserve)',
                'Small-batch artisan fruit preserve from winter orchard harvests',
                'Slow-cooked blood orange segments infused with whole green cardamom, for toast, parathas, and cheese boards.',
                'pahadi-specials',
                'Kinnaur, 2,300m',
                0,
                '/images/himswad-blood-orange.jpg',
                'Limited Harvest',
                '9 Months',
                ['Tangy Blood Orange', 'Aromatic Cardamom', 'Small Batch'],
                ['Blood Oranges', 'Green Cardamom', 'Cane Sugar'],
                $pickleHighlights,
                false,
                false,
                7,
                [
                    ['weight' => '250g', 'price' => 429, 'compare_at_price' => 479],
                    ['weight' => '500g', 'price' => 799, 'compare_at_price' => 899],
                ],
            ),
            $this->jar(
                'mango-pickle-spices-heritage-batch',
                'Mango Pickle & Spices (Heritage)',
                'Traditional recipe sun-cured in glass martabans',
                'A pure Pahadi taste crafted with hand-pounded spices, raw orchard mangoes, and cold-pressed mustard oil.',
                'pickles',
                'Chamba, 1,600m',
                2,
                '/images/himswad-mango-pickle.jpg',
                "Chef's Pick",
                '12 Months',
                ['Tangy Raw Mango', 'Roasted Spices', 'Pure Pahadi'],
                ['Raw Mountain Mango', 'Mustard Oil', 'Roasted Spices'],
                $pickleHighlights,
                false,
                false,
                8,
                [
                    ['weight' => '250g', 'price' => 369, 'compare_at_price' => 419],
                    ['weight' => '500g', 'price' => 679, 'compare_at_price' => 749],
                ],
            ),
            $this->jar(
                'mango-pickle-spices-bold-jar',
                'Mango Pickle & Spices (Bold Batch)',
                'Traditional recipe with bold and spicy Himalayan heat',
                'Hand-packed small-batch Mango Pickle & Spices with bold traditional flavour and crisp mountain spice.',
                'pickles',
                'Tirthan Valley, 1,700m',
                3,
                '/images/himswad-mango-red.jpg',
                'Rare Batch',
                '12 Months',
                ['Fiery Chilli', 'Tangy Mango', 'Cold-Pressed Oil'],
                ['Raw Mango', 'Red Chillies', 'Mustard Oil'],
                $pickleHighlights,
                false,
                false,
                9,
                [
                    ['weight' => '250g', 'price' => 419, 'compare_at_price' => 469],
                    ['weight' => '500g', 'price' => 769, 'compare_at_price' => 849],
                ],
            ),
        ];
    }

    private function jar(
        string $slug,
        string $name,
        string $tagline,
        string $description,
        string $categorySlug,
        string $origin,
        int $heat,
        string $image,
        string $badge,
        string $shelfLife,
        array $notes,
        array $ingredients,
        array $highlights,
        bool $featured,
        bool $bestseller,
        int $rank,
        array $variants,
    ): array {
        return [
            'slug' => $slug,
            'name' => $name,
            'tagline' => $tagline,
            'description' => $description,
            'category_slug' => $categorySlug,
            'origin' => $origin,
            'heat_level' => $heat,
            'image' => $image,
            'badge' => $badge,
            'shelf_life' => $shelfLife,
            'tasting_notes' => $notes,
            'ingredients' => $ingredients,
            'highlights' => $highlights,
            'is_featured' => $featured,
            'is_bestseller' => $bestseller,
            'featured_rank' => $rank,
            'variants' => $variants,
            'gallery' => [$image],
        ];
    }
}
