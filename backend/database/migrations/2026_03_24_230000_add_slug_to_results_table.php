<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('results', function (Blueprint $table) {
            $table->string('slug')->nullable()->after('id');
        });

        // Backfill existing rows so the frontend can address results by slug.
        // We add the id suffix to guarantee uniqueness without extra queries.
        $results = \Illuminate\Support\Facades\DB::table('results')
            ->select(['id', 'title', 'slug'])
            ->get();

        foreach ($results as $row) {
            $current = is_string($row->slug) ? trim($row->slug) : '';
            if ($current !== '') {
                continue;
            }

            $base = Str::slug((string) ($row->title ?? 'result'));
            $base = $base !== '' ? $base : 'result';
            $slug = $base . '-' . $row->id;

            \Illuminate\Support\Facades\DB::table('results')
                ->where('id', $row->id)
                ->update(['slug' => $slug]);
        }

        Schema::table('results', function (Blueprint $table) {
            $table->unique('slug');
        });
    }

    public function down(): void
    {
        Schema::table('results', function (Blueprint $table) {
            $table->dropUnique(['slug']);
            $table->dropColumn('slug');
        });
    }
};
