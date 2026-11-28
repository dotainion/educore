<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;

class Grade extends Model
{
    use HasUuids, SoftDeletes;

    protected $primaryKey = 'gradeId';
    protected $guarded = [];
    protected $guard_name = 'sanctum';

    protected $with = [];

    protected $fillable = [
        'gradeId',
        'studentId',
        'subjectId',
        'termId',
        'academicYear',
        'grade',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function uniqueIds(){
        return [
            'gradeId'
        ];
    }
}