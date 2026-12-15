<?php

namespace App\Console\Commands;

use App\Models\Banner;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\HomepageSection;
use App\Models\Product;
use App\Models\StoreSetting;
use App\Services\ProductCatalog;
use Illuminate\Console\Command;

class CatalogProofCommand extends Command
{
    protected $signature = 'himswad:catalog-proof';

    protected $description = 'Create one live catalog record when the shop has no database product yet';

    public function handle(ProductCatalog $catalog): int
    {
        if (Product::query()->exists()) {
            $this->line('PROOF_PRODUCT=skipped');
            $this->line('PROOF_PUBLIC='.Product::query()->visible()->count());

            return self::SUCCESS;
        }

        $category = Category::query()->where('is_active', true)->orderBy('sort_order')->first();

        if (! $category) {
            $category = Category::query()->create([
                'name' => 'Pickles',
                'slug' => 'pickles',
                'description' => 'Small-batch Himachali pickles.',
                'is_active' => true,
                'is_featured' => true,
                'sort_order' => 1,
            ]);
            $this->line('PROOF_CATEGORY=created');
        } else {
            $this->line('PROOF_CATEGORY=existing');
        }

        $slug = 'catalog-connection-check';
        $product = Product::query()->where('slug', $slug)->first();

        if (! $product) {
            $product = $catalog->sync([
                'category_slug' => $category->slug,
                'slug' => $slug,
                'sku' => 'CMS-CHECK-1',
                'name' => 'Catalog connection check',
                'tagline' => 'Database product',
                'description' => 'Created through the catalog service to confirm the shop reads MySQL.',
                'origin' => 'Himachal Pradesh',
                'image' => 'https://pixxelu.com/dev/himswad/images/himswad-mango-pickle.jpg',
                'gallery_images' => ['https://pixxelu.com/dev/himswad/images/himswad-mango-pickle.jpg'],
                'stock_quantity' => 12,
                'status' => 'active',
                'is_featured' => true,
                'is_bestseller' => true,
                'variants' => [[
                    'weight' => '250g',
                    'price' => 349,
                    'compare_at_price' => 399,
                ]],
            ]);
            $copy = $catalog->duplicate($product);
            $this->line('PROOF_PRODUCT=created');
            $this->line('PROOF_DUPLICATE='.$copy->slug);
            $this->line('PROOF_DUPLICATE_SKU='.$copy->sku);
        } else {
            $this->line('PROOF_PRODUCT=existing');
        }

        $this->line('PROOF_SLUG='.$slug);
        $this->line('PROOF_PUBLIC='.Product::query()->visible()->count());

        if (! Banner::query()->where('is_visible', true)->exists()) {
            Banner::query()->create([
                'placement' => 'hero',
                'heading' => 'New from the Himalayas',
                'subtitle' => 'Small-batch mountain provisions',
                'description' => 'Published from the banner library.',
                'cta_text' => 'Shop the jars',
                'cta_link' => '/shop',
                'desktop_image' => 'https://pixxelu.com/dev/himswad/images/hero-banner-lemon.png',
                'mobile_image' => 'https://pixxelu.com/dev/himswad/images/hero-banner-lemon.png',
                'sort_order' => 1,
                'is_visible' => true,
            ]);
            $this->line('PROOF_BANNER=created');
        } else {
            $this->line('PROOF_BANNER=existing');
        }

        $settings = StoreSetting::current();
        if (blank($settings->logo_url)) {
            $settings->update([
                'logo_url' => 'https://pixxelu.com/dev/himswad/images/himswad-logo.svg',
                'footer_logo_url' => 'https://pixxelu.com/dev/himswad/images/himswad-logo.svg',
            ]);
            $this->line('PROOF_LOGO=set');
        } else {
            $this->line('PROOF_LOGO=existing');
        }

        HomepageSection::query()->where('key', 'handpicked')->update([
            'title' => HomepageSection::query()->where('key', 'handpicked')->value('title') ?: 'Featured from the hills',
        ]);
        $this->line('PROOF_SECTION=handpicked');

        if (! Coupon::query()->where('code', 'HILLCHECK')->exists()) {
            Coupon::query()->create([
                'code' => 'HILLCHECK',
                'type' => 'percent',
                'value' => 10,
                'min_subtotal' => 100,
                'is_active' => true,
            ]);
            $this->line('PROOF_COUPON=created');
        } else {
            $this->line('PROOF_COUPON=existing');
        }

        return self::SUCCESS;
    }
}
