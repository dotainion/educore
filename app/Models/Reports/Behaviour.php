<?php

namespace App\Models\Reports;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;

class Behaviour extends Model
{
    use HasUuids, SoftDeletes;

    protected $table = 'progress_report_behaviours';

    protected $primaryKey = 'behaviourId';
    protected $guarded = [];
    protected $guard_name = 'sanctum';

    protected $with = [];

    protected $fillable = [
        'behaviourId',

        'reportId',
        'termId',

        'sessions',
        'absent',
        'late',

        'attitudeToAuthority',
        'responsibility',
        'coOperation',
        'attitudeToCorrection',
        'leadership',
        'deportment',
        'sociability',
        'initiative',
        'conflictManagement',
        'application',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function uniqueIds(){
        return [
            'behaviourId',
        ];
    }
}