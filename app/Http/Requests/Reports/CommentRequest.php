<?php

namespace App\Http\Requests\Reports;

use App\Http\Requests\BaseRequest;

class CommentRequest extends BaseRequest
{
    protected array $rules = [
        'commentId' => [],
        'reportId' => [],
        'termId' => [],
        'teacherComment' => ['max:255'],
        'deanComments' => ['max:255'],
    ];
    protected array $required = [
        'reportId',
        'termId',
    ];
    
    public function authorize(): bool{
        return true;
    }
}
