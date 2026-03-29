<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('briefing_registrations', function (Blueprint $table) {
            $table->id();

            $table->string('reference_code', 20)->unique();

            $table->string('program_slug', 255)->nullable();
            $table->string('seminar_title', 255);
            $table->string('city', 120);
            $table->date('starts_on');
            $table->date('ends_on');
            $table->string('fee_text', 120);

            $table->unsignedInteger('attendees_count');
            $table->string('status', 40)->default('started');

            $table->json('attendees')->nullable();
            $table->json('billing')->nullable();

            $table->boolean('terms_accepted')->default(false);
            $table->timestamp('completed_at')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('briefing_registrations');
    }
};
