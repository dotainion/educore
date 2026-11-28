<?php

namespace App\Models\Reports;

use App\Models\Student;
use App\Models\Term;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;

class Report extends Model
{
    use HasUuids, SoftDeletes;

    protected $primaryKey = 'reportId';
    protected $guarded = [];
    protected $guard_name = 'sanctum';

    protected $with = ['student', 'term'];

    protected $fillable = [
        'reportId',
        'studentId',
        'termId',
        'createdById',
        'academicYear',
        'subjectsPassed',
        'promotionStatus',
        'status'
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function uniqueIds(){
        return [
            'reportId',
            'studentId',
            'termId',
            'createdById'
        ];
    }

    public function term(){
        return $this->hasOne(Term::class, 'termId', 'termId');
    }

    public function student(){
        return $this->hasOne(Student::class, 'studentId', 'studentId');
    }
}