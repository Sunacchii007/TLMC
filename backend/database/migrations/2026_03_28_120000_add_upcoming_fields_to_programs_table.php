<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('programs', function (Blueprint $table) {
            $table->boolean('is_upcoming')->default(false)->after('delivery');
            $table->string('upcoming_city', 120)->nullable()->after('is_upcoming');
            $table->string('upcoming_venue', 255)->nullable()->after('upcoming_city');
            $table->date('upcoming_starts_on')->nullable()->after('upcoming_venue');
            $table->date('upcoming_ends_on')->nullable()->after('upcoming_starts_on');
            $table->string('upcoming_fee_text', 120)->nullable()->after('upcoming_ends_on');
        });
    }

    public function down(): void
    {
        Schema::table('programs', function (Blueprint $table) {
            $table->dropColumn([
                'is_upcoming',
                'upcoming_city',
                'upcoming_venue',
                'upcoming_starts_on',
                'upcoming_ends_on',
                'upcoming_fee_text',
            ]);
        });
    }
};
