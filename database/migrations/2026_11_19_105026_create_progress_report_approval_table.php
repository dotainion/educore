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
        Schema::create('progress_report_approvals', function (Blueprint $table) {
            $table->uuid('approvalId')->primary();

            $table->uuid('reportId');
            $table->uuid('termId');

            $table->string('teacher1Signature')->nullable()->default(null);
            $table->string('teacher2Signature')->nullable()->default(null);
            $table->string('principalSignature')->nullable()->default(null);
            $table->string('deanSignature')->nullable()->default(null);

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('progress_report_approvals');
    }
};
