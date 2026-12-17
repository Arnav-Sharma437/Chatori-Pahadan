<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->string('video_url', 2048)->nullable()->after('image');
        });

        DB::table('homepage_sections')->whereIn('key', [
            'categories',
            'story',
            'bestsellers',
            'brand_story',
            'promo',
            'new_arrivals',
        ])->delete();

        DB::table('homepage_sections')->where('key', 'campaign')->update(['sort_order' => 7]);
        DB::table('homepage_sections')->where('key', 'handpicked')->update(['sort_order' => 8]);

        $now = now();
        DB::table('homepage_sections')->updateOrInsert(
            ['key' => 'journey'],
            [
                'label' => 'Jar journey',
                'title' => 'The Slow Road of a HimSwad Jar',
                'description' => null,
                'sort_order' => 6,
                'is_visible' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ]
        );
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn('video_url');
        });

        DB::table('homepage_sections')->where('key', 'journey')->delete();
    }
};
