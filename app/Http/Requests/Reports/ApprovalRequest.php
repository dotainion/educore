<?php

namespace App\Http\Requests\Reports;

use App\Http\Requests\BaseRequest;

class ApprovalRequest extends BaseRequest
{
    protected array $rules = [
        'approvalId' => [],
        'reportId' => [],
        'termId' => [],
        'teacher1Signature' => [],
        'teacher2Signature' => [],
        'principalSignature' => [],
        'deanSignature' => [],
    ];
    protected array $required = [
        'reportId',
        'termId',
    ];
    
    public function authorize(): bool{
        return true;
    }
}
