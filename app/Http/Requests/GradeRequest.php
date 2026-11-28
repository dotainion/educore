<?php

namespace App\Http\Requests;

class GradeRequest extends BaseRequest
{
    protected array $rules = [
        'gradeId' => [],
        'studentId' => [],
        'subjectId' => [],
        'termId' => [],
        'academicYear' => [],
        'grade' => [],
    ];
    protected array $update_only_rules = [
        'gradeId' => ['required', 'string'],
    ];
    protected array $required = [
        'studentId',
        'subjectId',
        'termId',
        'academicYear',
        'grade',
    ];
    
    public function authorize(): bool{
        return true;
    }
}
