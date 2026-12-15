<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('coupons', function (Blueprint $table) {
            $table->timestamp('starts_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->unsignedInteger('usage_limit')->nullable();
            $table->unsignedInteger('used_count')->default(0);
        });

        Schema::table('categories', function (Blueprint $table) {
            $table->boolean('is_featured')->default(false);
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->unsignedInteger('tax_amount')->default(0);
        });

        Schema::create('banners', function (Blueprint $table) {
            $table->id();
            $table->string('placement');
            $table->string('heading')->nullable();
            $table->text('description')->nullable();
            $table->string('cta_text')->nullable();
            $table->string('cta_link')->nullable();
            $table->string('desktop_image');
            $table->string('mobile_image')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_visible')->default(false);
            $table->timestamps();
        });

        Schema::create('homepage_sections', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->string('label');
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_visible')->default(true);
            $table->timestamps();
        });

        Schema::create('store_settings', function (Blueprint $table) {
            $table->id();
            $table->string('store_name')->default('HimSwad');
            $table->string('contact_email')->nullable();
            $table->string('contact_phone')->nullable();
            $table->string('contact_address')->nullable();
            $table->string('currency', 3)->default('INR');
            $table->unsignedInteger('shipping_charge')->default(0);
            $table->unsignedInteger('free_shipping_threshold')->default(1200);
            $table->unsignedTinyInteger('tax_rate')->default(0);
            $table->boolean('tax_inclusive')->default(true);
            $table->boolean('cod_enabled')->default(true);
            $table->boolean('prepaid_enabled')->default(false);
            $table->string('payment_provider')->nullable();
            $table->string('payment_key')->nullable();
            $table->text('payment_secret')->nullable();
            $table->text('payment_webhook_secret')->nullable();
            $table->string('delivery_note')->nullable();
            $table->string('delivery_days')->nullable();
            $table->string('logo_url')->nullable();
            $table->string('favicon_url')->nullable();
            $table->timestamps();
        });

        $now = now();
        DB::table('store_settings')->insert([
            'store_name' => 'HimSwad',
            'contact_email' => 'connect@himswad.in',
            'contact_address' => 'Palampur & Kangra Valley, Himachal Pradesh 176061',
            'currency' => 'INR',
            'shipping_charge' => 0,
            'free_shipping_threshold' => 1200,
            'tax_rate' => 0,
            'tax_inclusive' => true,
            'cod_enabled' => true,
            'prepaid_enabled' => false,
            'delivery_days' => '3–5 days',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        $sections = [
            ['hero', 'Hero banner', 1],
            ['marquee', 'Benefits marquee', 2],
            ['categories', 'Category circles', 3],
            ['story', 'Mountain story', 4],
            ['favourites', 'Pahadi favourites', 5],
            ['campaign', 'Campaign banners', 6],
            ['handpicked', 'Handpicked products', 7],
            ['bestsellers', 'Bestsellers', 8],
            ['brand_story', 'Brand story', 9],
            ['promo', 'Offer banner', 10],
        ];

        foreach ($sections as [$key, $label, $order]) {
            DB::table('homepage_sections')->insert([
                'key' => $key,
                'label' => $label,
                'sort_order' => $order,
                'is_visible' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('store_settings');
        Schema::dropIfExists('homepage_sections');
        Schema::dropIfExists('banners');

        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn('tax_amount');
        });

        Schema::table('categories', function (Blueprint $table) {
            $table->dropColumn('is_featured');
        });

        Schema::table('coupons', function (Blueprint $table) {
            $table->dropColumn(['starts_at', 'expires_at', 'usage_limit', 'used_count']);
        });
    }
};
