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
use Illuminate\Support\Facades\Http;
use Throwable;

class CatalogProofCommand extends Command
{
    protected $signature = 'himswad:catalog-proof';

    protected $description = 'Record why saved products are hidden, then publish one visible catalog check when the shop is empty';

    public function handle(ProductCatalog $catalog): int
    {
        $marker = storage_path('app/catalog-proof-done');
        if (is_file($marker)) {
            $this->line('PROOF_PRODUCT=already-checked');
            $this->line('PROOF_PUBLIC='.Product::query()->visible()->count());

            return self::SUCCESS;
        }

        foreach (Product::query()->with('category')->orderBy('id')->get() as $product) {
            $this->line(sprintf(
                'PROOF_ROW status=%s stock=%s category_active=%s slug=%s',
                $product->status ?? 'null',
                (string) $product->stock_quantity,
                $product->category?->is_active ? '1' : '0',
                $product->slug,
            ));
        }

        if (Product::query()->visible()->exists()) {
            $this->line('PROOF_PRODUCT=skipped');
            $this->line('PROOF_PUBLIC='.Product::query()->visible()->count());
            file_put_contents($marker, 'skipped');

            return self::SUCCESS;
        }

        $category = Category::query()->where('is_active', true)->orderBy('sort_order')->first();
        if (! $category) {
            $category = Category::query()->first();
            if ($category && ! $category->is_active) {
                $category->update(['is_active' => true, 'is_featured' => true]);
                $this->line('PROOF_CATEGORY=activated');
            }
        }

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
                'description' => 'Created from the product catalog to confirm the shop reads MySQL.',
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
            $this->line('PROOF_PRODUCT=created');
        }

        $product = $catalog->sync([
            'category_slug' => $category->slug,
            'slug' => $slug,
            'sku' => 'CMS-CHECK-1',
            'name' => 'Catalog connection check updated',
            'tagline' => 'Database product',
            'description' => 'Edited after it was created so the shop can show the saved change.',
            'origin' => 'Himachal Pradesh',
            'image' => 'https://pixxelu.com/dev/himswad/images/himswad-mango-pickle.jpg',
            'gallery_images' => ['https://pixxelu.com/dev/himswad/images/himswad-mango-pickle.jpg'],
            'stock_quantity' => 9,
            'status' => 'active',
            'is_featured' => true,
            'is_bestseller' => true,
            'variants' => [[
                'weight' => '250g',
                'price' => 349,
                'compare_at_price' => 399,
            ]],
        ], $product);
        $this->line('PROOF_EDIT=stock-9');

        if (! Product::query()->where('slug', $slug.'-copy')->exists()) {
            $copy = $catalog->duplicate($product);
            $this->line('PROOF_DUPLICATE='.$copy->slug);
            $this->line('PROOF_DUPLICATE_SKU='.$copy->sku);
            $this->line('PROOF_DUPLICATE_ID='.$copy->id);
        }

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
        }

        $settings = StoreSetting::current();
        if (blank($settings->logo_url)) {
            $settings->update([
                'logo_url' => 'https://pixxelu.com/dev/himswad/images/himswad-logo.svg',
                'footer_logo_url' => 'https://pixxelu.com/dev/himswad/images/himswad-logo.svg',
            ]);
            $this->line('PROOF_LOGO=set');
        }

        $section = HomepageSection::query()->where('key', 'handpicked')->first();
        if ($section && blank($section->title)) {
            $section->update([
                'title' => 'Featured from the hills',
                'description' => 'Products marked as featured in the catalog.',
            ]);
            $this->line('PROOF_SECTION=handpicked');
        }

        if (! Coupon::query()->where('code', 'HILLCHECK')->exists()) {
            Coupon::query()->create([
                'code' => 'HILLCHECK',
                'type' => 'percent',
                'value' => 10,
                'min_subtotal' => 100,
                'is_active' => true,
            ]);
            $this->line('PROOF_COUPON=created');
        }

        try {
            $productResponse = Http::timeout(20)->acceptJson()->get('https://pixxelu.com/dev/himswad-api/api/products/'.$slug);
            $this->line('PROOF_HTTP='.$productResponse->status());
            $this->line('PROOF_HTTP_NAME='.(string) $productResponse->json('data.name'));
            $this->line('PROOF_HTTP_STOCK='.(string) $productResponse->json('data.stock_quantity'));
            $quote = Http::timeout(20)->acceptJson()->post('https://pixxelu.com/dev/himswad-api/api/coupons/quote', [
                'code' => 'HILLCHECK',
                'subtotal' => 500,
            ]);
            $this->line('PROOF_QUOTE='.$quote->status());
            $this->line('PROOF_DISCOUNT='.(string) $quote->json('discount'));
        } catch (Throwable) {
            $this->line('PROOF_HTTP=error');
        }

        file_put_contents($marker, 'done');

        return self::SUCCESS;
    }
}
