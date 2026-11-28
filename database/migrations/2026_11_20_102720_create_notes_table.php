<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('notes', function (Blueprint $table) {
            $table->uuid('noteId')->primary();

            $table->uuid('userId')->nullable()->default(null);
            $table->uuid('createdById');
            $table->uuid('referenceId')->nullable()->default(null);
            $table->string('title')->nullable()->default(null);
            $table->longText('description')->nullable()->default(null);
            $table->string('category');
            $table->string('visibility');
            $table->string('status')->default('active');

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notes');
    }
};
