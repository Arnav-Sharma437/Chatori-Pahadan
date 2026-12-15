<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('banners', function (Blueprint $table) {
            $table->string('subtitle')->nullable()->after('heading');
        });

        Schema::table('store_settings', function (Blueprint $table) {
            $table->string('footer_logo_url')->nullable()->after('logo_url');
        });

        Schema::table('homepage_sections', function (Blueprint $table) {
            $table->string('title')->nullable()->after('label');
            $table->text('description')->nullable()->after('title');
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->string('payment_reference')->nullable()->after('payment_status');
        });

        Schema::create('homepage_blocks', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('image')->nullable();
            $table->string('cta_text')->nullable();
            $table->string('cta_link')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_visible')->default(false);
            $table->timestamps();
        });

        $now = now();
        DB::table('homepage_sections')->insertOrIgnore([
            'key' => 'new_arrivals',
            'label' => 'New arrivals',
            'sort_order' => 55,
            'is_visible' => true,
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('homepage_sections')->where('key', 'categories')->update(['label' => 'Featured categories']);
        DB::table('homepage_sections')->where('key', 'handpicked')->update(['label' => 'Featured products']);
        DB::table('homepage_sections')->where('key', 'bestsellers')->update(['label' => 'Best sellers']);
        DB::table('homepage_sections')->where('key', 'promo')->update(['label' => 'Promotional section']);
    }

    public function down(): void
    {
        Schema::dropIfExists('homepage_blocks');

        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn('payment_reference');
        });

        Schema::table('homepage_sections', function (Blueprint $table) {
            $table->dropColumn(['title', 'description']);
        });

        Schema::table('store_settings', function (Blueprint $table) {
            $table->dropColumn('footer_logo_url');
        });

        Schema::table('banners', function (Blueprint $table) {
            $table->dropColumn('subtitle');
        });

        DB::table('homepage_sections')->where('key', 'new_arrivals')->delete();
    }
};
