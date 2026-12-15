<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Coupon;
use App\Models\Product;
use App\Models\StoreSetting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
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
        $this->assertCount(10, $response->json('sections'));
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
}
