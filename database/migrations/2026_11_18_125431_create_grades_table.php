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
        Schema::create('grades', function (Blueprint $table) {
            $table->uuid('gradeId')->primary();

            $table->uuid('studentId');
            $table->foreign('studentId')
                ->references('studentId')
                ->on('students')
                ->cascadeOnDelete();

            $table->uuid('subjectId');
            $table->foreign('subjectId')
                ->references('subjectId')
                ->on('subjects')
                ->cascadeOnDelete();

            $table->uuid('termId');
            $table->foreign('termId')
                ->references('termId')
                ->on('terms')
                ->cascadeOnDelete();

            $table->string('academicYear');
            $table->decimal('grade', 5, 2);

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('grades');
    }
};
