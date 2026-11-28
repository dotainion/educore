<?php

namespace App\Models\Reports;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;

class Approval extends Model
{
    use HasUuids, SoftDeletes;

    protected $table = 'progress_report_approvals';

    protected $primaryKey = 'approvalId';
    protected $guarded = [];
    protected $guard_name = 'sanctum';

    protected $with = [];

    protected $fillable = [
        'approvalId',
        'reportId',
        'termId',
        'teacher1Signature',
        'teacher2Signature',
        'principalSignature',
        'deanSignature',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function uniqueIds(){
        return [
            'approvalId',
            'reportId',
            'termId',
        ];
    }
}