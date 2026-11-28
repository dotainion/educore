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
        Schema::create('progress_report_performance_comments', function (Blueprint $table) {
            $table->uuid('commentId')->primary();

            $table->uuid('reportId');
            $table->uuid('termId');

            $table->longText('teacherComment')->nullable();
            $table->longText('deanComments')->nullable();

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('progress_report_performance_comments');
    }
};
