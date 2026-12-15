<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Coupon;
use App\Models\Product;
use App\Models\StoreSetting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class StoreContentTest extends TestCase
{
    use RefreshDatabase;

    public function test_storefront_hides_payment_secrets_and_keeps_existing_defaults(): void
    {
        $settings = StoreSetting::current();
        $settings->update([
            'prepaid_enabled' => true,
            'payment_provider' => 'razorpay',
            'payment_key' => 'rzp_test_public',
            'payment_secret' => 'super-secret-value',
        ]);

        $response = $this->getJson('/api/storefront')
            ->assertOk()
            ->assertJsonPath('settings.currency', 'INR')
            ->assertJsonPath('settings.shipping_charge', 0)
            ->assertJsonPath('settings.free_shipping_threshold', 1200)
            ->assertJsonPath('settings.store_name', 'HimSwad')
            ->assertJsonPath('settings.payment_key', 'rzp_test_public');

        $this->assertStringNotContainsString('super-secret-value', $response->getContent());
        $this->assertCount(11, $response->json('sections'));
    }

    public function test_coupon_quote_respects_minimum_expiry_and_usage_on_checkout(): void
    {
        $category = Category::create([
            'name' => 'Pickles',
            'slug' => 'pickles',
            'sort_order' => 1,
        ]);
        $product = Product::create([
            'category_id' => $category->id,
            'slug' => 'coupon-pickle',
            'name' => 'Coupon Pickle',
            'tagline' => 'Jar',
            'description' => 'Jar',
            'origin' => 'Kangra',
            'heat_level' => 1,
            'image' => '/images/himswad-mango-pickle.jpg',
            'tasting_notes' => ['Tangy'],
            'ingredients' => ['Mango'],
            'highlights' => ['Small batch'],
            'in_stock' => true,
            'stock_quantity' => 5,
            'status' => 'active',
        ]);
        $product->variants()->create([
            'weight' => '250g',
            'price' => 400,
            'is_default' => true,
        ]);

        Coupon::create([
            'code' => 'HILL10',
            'type' => 'percent',
            'value' => 10,
            'min_subtotal' => 500,
            'is_active' => true,
            'usage_limit' => 1,
        ]);

        $this->postJson('/api/coupons/quote', ['code' => 'HILL10', 'subtotal' => 400])
            ->assertStatus(422);

        $this->postJson('/api/coupons/quote', ['code' => 'HILL10', 'subtotal' => 800])
            ->assertOk()
            ->assertJsonPath('discount', 80)
            ->assertJsonPath('code', 'HILL10');

        $token = $this->postJson('/api/carts')->assertCreated()->json('data.token');
        $this->postJson("/api/carts/{$token}/items", [
            'slug' => 'coupon-pickle',
            'weight' => '250g',
            'quantity' => 2,
        ])->assertOk();
        $this->postJson("/api/carts/{$token}/coupon", ['code' => 'HILL10'])->assertOk();

        $this->postJson('/api/orders', [
            'cart_token' => $token,
            'customer_name' => 'Asha Sharma',
            'customer_email' => 'asha@example.com',
            'customer_phone' => '9812345678',
            'line1' => '12 Ridge Road',
            'city' => 'Shimla',
            'state' => 'Himachal Pradesh',
            'postal_code' => '171001',
            'payment_method' => 'cod',
        ])->assertCreated()
            ->assertJsonPath('data.discount', 80)
            ->assertJsonPath('data.total', 720)
            ->assertJsonPath('data.payment_status', 'unpaid');

        $this->assertSame(1, Coupon::first()->used_count);

        $this->postJson('/api/coupons/quote', ['code' => 'HILL10', 'subtotal' => 800])
            ->assertStatus(422);
    }

    public function test_prepaid_checkout_is_rejected_until_it_is_configured(): void
    {
        $category = Category::create(['name' => 'Pickles', 'slug' => 'pickles', 'sort_order' => 1]);
        $product = Product::create([
            'category_id' => $category->id,
            'slug' => 'pay-pickle',
            'name' => 'Pay Pickle',
            'tagline' => 'Jar',
            'description' => 'Jar',
            'origin' => 'Kangra',
            'heat_level' => 0,
            'image' => '/images/himswad-mango-pickle.jpg',
            'tasting_notes' => ['Tangy'],
            'ingredients' => ['Mango'],
            'highlights' => ['Small batch'],
            'in_stock' => true,
            'stock_quantity' => 4,
            'status' => 'active',
        ]);
        $product->variants()->create(['weight' => '250g', 'price' => 300, 'is_default' => true]);
        $token = $this->postJson('/api/carts')->json('data.token');
        $this->postJson("/api/carts/{$token}/items", [
            'slug' => 'pay-pickle',
            'weight' => '250g',
            'quantity' => 1,
        ]);

        $this->postJson('/api/orders', [
            'cart_token' => $token,
            'customer_name' => 'Asha Sharma',
            'customer_email' => 'asha@example.com',
            'customer_phone' => '9812345678',
            'line1' => '12 Ridge Road',
            'city' => 'Shimla',
            'state' => 'Himachal Pradesh',
            'postal_code' => '171001',
            'payment_method' => 'prepaid',
        ])->assertStatus(422);

        $this->assertSame(4, $product->fresh()->stock_quantity);
    }

    public function test_admin_can_publish_a_banner_without_exposing_it_while_hidden(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        Sanctum::actingAs($admin);

        $this->postJson('/api/admin/banners', [
            'placement' => 'campaign',
            'heading' => 'Winter batch',
            'desktop_image' => 'https://pixxelu.com/dev/himswad/images/banner-traditional-pickles.jpg',
            'sort_order' => 1,
            'is_visible' => false,
        ])->assertCreated();

        $this->getJson('/api/storefront')->assertOk()->assertJsonCount(0, 'banners');

        $bannerId = $this->getJson('/api/admin/banners')->json('data.0.id');
        $this->patchJson("/api/admin/banners/{$bannerId}", [
            'placement' => 'campaign',
            'heading' => 'Winter batch',
            'desktop_image' => 'https://pixxelu.com/dev/himswad/images/banner-traditional-pickles.jpg',
            'is_visible' => true,
        ])->assertOk();

        $this->getJson('/api/storefront')
            ->assertOk()
            ->assertJsonPath('banners.0.heading', 'Winter batch');
    }

    public function test_an_active_admin_product_is_public_and_a_duplicate_is_a_new_record(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        Sanctum::actingAs($admin);

        $this->postJson('/api/admin/categories', [
            'name' => 'Pickles',
            'slug' => 'pickles',
            'is_active' => true,
        ])->assertSuccessful();

        $created = $this->postJson('/api/admin/products', [
            'category_slug' => 'pickles',
            'slug' => 'kangra-lemon',
            'sku' => 'LEM-1',
            'name' => 'Kangra Lemon',
            'description' => 'A sun-cured lemon pickle.',
            'image' => 'https://pixxelu.com/dev/himswad/images/himswad-mango-pickle.jpg',
            'gallery_images' => ['https://pixxelu.com/dev/himswad/images/himswad-mango-pickle.jpg'],
            'stock_quantity' => 8,
            'status' => 'active',
            'is_featured' => true,
            'variants' => [[
                'weight' => '250g',
                'price' => 349,
                'compare_at_price' => 399,
            ]],
        ])->assertSuccessful();

        $id = $created->json('data.id');

        $this->getJson('/api/products')
            ->assertOk()
            ->assertJsonPath('data.0.slug', 'kangra-lemon')
            ->assertJsonPath('data.0.stock_quantity', 8);

        $this->getJson('/api/products/kangra-lemon')->assertOk()->assertJsonPath('data.name', 'Kangra Lemon');

        $this->putJson("/api/admin/products/{$id}", [
            'category_slug' => 'pickles',
            'slug' => 'kangra-lemon',
            'sku' => 'LEM-1',
            'name' => 'Kangra Lemon Pickle',
            'description' => 'A sun-cured lemon pickle.',
            'image' => 'https://pixxelu.com/dev/himswad/images/himswad-mango-pickle.jpg',
            'stock_quantity' => 5,
            'status' => 'active',
            'variants' => [[
                'weight' => '250g',
                'price' => 349,
                'compare_at_price' => 399,
            ]],
        ])->assertOk();

        $this->getJson('/api/products/kangra-lemon')
            ->assertOk()
            ->assertJsonPath('data.name', 'Kangra Lemon Pickle')
            ->assertJsonPath('data.stock_quantity', 5);

        $copy = $this->postJson("/api/admin/products/{$id}/duplicate")->assertSuccessful();
        $this->assertNotSame($id, $copy->json('data.id'));
        $this->assertNotSame('LEM-1', $copy->json('data.sku'));
        $this->assertSame(0, $copy->json('data.reviews') ? count($copy->json('data.reviews')) : 0);

        $this->putJson("/api/admin/products/{$id}", [
            'category_slug' => 'pickles',
            'slug' => 'kangra-lemon',
            'sku' => 'LEM-1',
            'name' => 'Kangra Lemon Pickle',
            'description' => 'A sun-cured lemon pickle.',
            'image' => 'https://pixxelu.com/dev/himswad/images/himswad-mango-pickle.jpg',
            'stock_quantity' => 5,
            'status' => 'draft',
            'variants' => [[
                'weight' => '250g',
                'price' => 349,
            ]],
        ])->assertOk();

        $this->getJson('/api/products/kangra-lemon')->assertNotFound();
    }

    public function test_prepaid_order_stays_unpaid_until_razorpay_confirms_capture(): void
    {
        StoreSetting::current()->update([
            'prepaid_enabled' => true,
            'payment_provider' => 'razorpay',
            'payment_key' => 'rzp_test_key',
            'payment_secret' => 'rzp_test_secret',
        ]);

        Http::fake([
            'https://api.razorpay.com/v1/orders' => Http::response(['id' => 'order_test_1', 'amount' => 30000], 200),
            'https://api.razorpay.com/v1/payments/pay_test_1' => Http::response([
                'id' => 'pay_test_1',
                'status' => 'captured',
                'amount' => 30000,
                'order_id' => 'order_test_1',
            ], 200),
        ]);

        $category = Category::create(['name' => 'Pickles', 'slug' => 'pickles', 'sort_order' => 1]);
        $product = Product::create([
            'category_id' => $category->id,
            'slug' => 'paid-pickle',
            'name' => 'Paid Pickle',
            'tagline' => 'Jar',
            'description' => 'Jar',
            'origin' => 'Kangra',
            'heat_level' => 0,
            'image' => '/images/himswad-mango-pickle.jpg',
            'tasting_notes' => ['Tangy'],
            'ingredients' => ['Mango'],
            'highlights' => ['Small batch'],
            'in_stock' => true,
            'stock_quantity' => 4,
            'status' => 'active',
        ]);
        $product->variants()->create(['weight' => '250g', 'price' => 300, 'is_default' => true]);

        $token = $this->postJson('/api/carts')->json('data.token');
        $this->postJson("/api/carts/{$token}/items", [
            'slug' => 'paid-pickle',
            'weight' => '250g',
            'quantity' => 1,
        ])->assertOk();

        $order = $this->postJson('/api/orders', [
            'cart_token' => $token,
            'customer_name' => 'Asha Sharma',
            'customer_email' => 'asha@example.com',
            'customer_phone' => '9812345678',
            'line1' => '12 Ridge Road',
            'city' => 'Shimla',
            'state' => 'Himachal Pradesh',
            'postal_code' => '171001',
            'payment_method' => 'prepaid',
        ])->assertCreated()
            ->assertJsonPath('data.payment_status', 'unpaid')
            ->assertJsonPath('data.razorpay.order_id', 'order_test_1');

        $number = $order->json('data.order_number');

        $this->postJson('/api/payments/razorpay/verify', [
            'order_number' => $number,
            'razorpay_order_id' => 'order_test_1',
            'razorpay_payment_id' => 'pay_test_1',
            'razorpay_signature' => 'not-the-signature',
        ])->assertStatus(422);

        $signature = hash_hmac('sha256', 'order_test_1|pay_test_1', 'rzp_test_secret');

        $this->postJson('/api/payments/razorpay/verify', [
            'order_number' => $number,
            'razorpay_order_id' => 'order_test_1',
            'razorpay_payment_id' => 'pay_test_1',
            'razorpay_signature' => $signature,
        ])->assertOk()->assertJsonPath('data.payment_status', 'paid');
    }
}
