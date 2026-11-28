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
        Schema::create('progress_report_behaviours', function (Blueprint $table) {
            $table->uuid('behaviourId')->primary();

            $table->uuid('reportId');
            $table->uuid('termId');

            $table->string('sessions');
            $table->string('absent');
            $table->string('late');

            $table->string('attitudeToAuthority');
            $table->string('responsibility');
            $table->string('coOperation');
            $table->string('attitudeToCorrection');
            $table->string('leadership');
            $table->string('deportment');
            $table->string('sociability');
            $table->string('initiative');
            $table->string('conflictManagement');
            $table->string('application');

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('progress_report_behaviours');
    }
};
