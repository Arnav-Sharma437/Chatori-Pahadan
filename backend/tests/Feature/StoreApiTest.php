<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Database\Seeders\CatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class StoreApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_health_reports_the_database_and_allows_the_storefront_origin(): void
    {
        $this->getJson('/api/health', ['Origin' => 'http://localhost:3000'])
            ->assertOk()
            ->assertHeader('Access-Control-Allow-Origin', 'http://localhost:3000')
            ->assertJsonPath('app', 'Chatori Pahadan');
    }

    public function test_catalog_seed_lists_shop_products(): void
    {
        $this->seed(CatalogSeeder::class);

        $this->getJson('/api/products?category=pickles')
            ->assertOk()
            ->assertJsonPath('data.0.slug', 'mango-pickle-and-spices');

        $this->getJson('/api/products/mango-pickle-spices-bold-jar')
            ->assertOk()
            ->assertJsonPath('data.price', 419);

        $this->assertSame(9, Product::count());
        $this->assertSame(4, Category::count());
    }

    public function test_cart_unlocks_the_free_gift_and_checkout_creates_an_order(): void
    {
        $category = Category::create([
            'name' => 'Pickles',
            'slug' => 'pickles',
            'sort_order' => 1,
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'slug' => 'test-pickle',
            'name' => 'Test Pickle',
            'tagline' => 'A jar for the cart',
            'description' => 'Test jar',
            'origin' => 'Kangra',
            'heat_level' => 1,
            'image' => '/images/himswad-mango-pickle.jpg',
            'tasting_notes' => ['Tangy'],
            'ingredients' => ['Mango'],
            'highlights' => ['Small batch'],
            'in_stock' => true,
            'stock_quantity' => 10,
            'status' => 'active',
            'featured_rank' => 1,
        ]);
        $product->variants()->create([
            'weight' => '250g',
            'price' => 500,
            'compare_at_price' => 550,
            'is_default' => true,
        ]);

        $token = $this->postJson('/api/carts')->assertCreated()->json('data.token');

        $this->postJson("/api/carts/{$token}/items", [
            'slug' => 'test-pickle',
            'weight' => '250g',
            'quantity' => 2,
        ])->assertOk()
            ->assertJsonPath('data.summary.subtotal', 1000)
            ->assertJsonPath('data.summary.free_gift', true)
            ->assertJsonPath('data.summary.free_shipping', false)
            ->assertJsonPath('data.summary.next_milestone.remaining', 200);

        $order = $this->postJson('/api/orders', [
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
            ->assertJsonPath('data.total', 1000)
            ->assertJsonPath('data.status', 'pending');

        $this->assertNotEmpty($order->json('data.order_number'));
        $this->assertSame(8, $product->fresh()->stock_quantity);
        $this->getJson("/api/carts/{$token}")
            ->assertOk()
            ->assertJsonCount(0, 'data.items');
    }

    public function test_customers_cannot_open_admin_orders(): void
    {
        $customer = User::factory()->create(['role' => 'customer']);
        $admin = User::factory()->create([
            'role' => 'admin',
            'email' => 'admin@himswad.local',
        ]);

        Sanctum::actingAs($customer);
        $this->getJson('/api/admin/orders')->assertForbidden();

        Sanctum::actingAs($admin);
        $this->getJson('/api/admin/orders')->assertOk();
    }

    public function test_admin_login_is_rejected_for_customers_and_dashboard_uses_orders(): void
    {
        $customer = User::factory()->create([
            'role' => 'customer',
            'email' => 'buyer@example.com',
            'password' => 'secret-pass',
        ]);

        $this->postJson('/api/admin/login', [
            'email' => $customer->email,
            'password' => 'secret-pass',
        ])->assertForbidden();

        $admin = User::factory()->create([
            'role' => 'admin',
            'email' => 'owner@himswad.test',
            'password' => 'secret-pass',
        ]);

        $token = $this->postJson('/api/admin/login', [
            'email' => $admin->email,
            'password' => 'secret-pass',
        ])->assertOk()->json('token');

        $this->withToken($token)
            ->getJson('/api/admin/dashboard')
            ->assertOk()
            ->assertJsonPath('total_orders', 0)
            ->assertJsonPath('total_customers', 1);

        $this->withToken($token)
            ->postJson('/api/admin/logout')
            ->assertOk();

        $this->assertSame(0, \Laravel\Sanctum\PersonalAccessToken::count());

        $this->app['auth']->forgetGuards();

        $this->withToken($token)
            ->getJson('/api/admin/me')
            ->assertUnauthorized();
    }
}
