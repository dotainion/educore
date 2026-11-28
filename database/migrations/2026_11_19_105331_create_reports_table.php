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
        Schema::create('reports', function (Blueprint $table) {
            $table->uuid('reportId')->primary();

            $table->uuid('createdById');
            $table->uuid('studentId');
            $table->uuid('termId');
            $table->string('academicYear');
            $table->string('subjectsPassed');// 10/70
            $table->string('promotionStatus');//PROMOTED/ NOT PROMOTED
            $table->string('status')->default('draft');

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reports');
    }
};
