<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $now = now();
        DB::table('homepage_sections')->updateOrInsert(
            ['key' => 'spotlight'],
            [
                'label' => 'Three jars',
                'title' => 'Three Jars from the Valley',
                'description' => 'Sun-cured, hand-packed, and ready for the table.',
                'sort_order' => 3,
                'is_visible' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ]
        );
    }

    public function down(): void
    {
        DB::table('homepage_sections')->where('key', 'spotlight')->delete();
    }
};
