<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('programs', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 180)->unique();
            $table->string('title');
            $table->string('category', 120);
            $table->string('image')->nullable();
            $table->text('summary')->nullable();
            $table->string('audience')->nullable();
            $table->string('duration', 100)->nullable();
            $table->string('format', 120)->nullable();
            $table->json('outcomes')->nullable();
            $table->json('curriculum')->nullable();
            $table->json('delivery')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('programs');
    }
};
