<?php

namespace App\Http\Requests\Reports;

use App\Http\Requests\BaseRequest;
use Override;

class ReportRequest extends BaseRequest
{
    protected array $rules = [
        'academicYear' => ['required', 'string'],
        'subjectsPassed' => [],
        'promotionStatus' => ['in:promoted,not promoted,pending'],
        'status' => ['in:draft,published,pending,pending-review']
    ];
    protected array $create_only_rules = [
        'studentId' => ['required', 'string'],
        'termId' => ['required', 'string'],
        'createdById' => ['required', 'string'],
    ];
    protected array $update_only_rules = [
        'reportId' => ['required', 'string'],
    ];

    public function __construct(array $query = [], array $request = [], array $attributes = [], array $cookies = [], array $files = [], array $server = [], $content = null)
    {
        $this->rules['subjectsPassed'] = [
            'required',
            'regex:/^(pending|100|[0-9]{1,2}\/(100|[0-9]{1,2}))$/i',
            function ($attribute, $value, $fail) {
                if (strtolower($value) === 'pending') {
                    return;
                }

                [$left, $right] = explode('/', $value);

                if ((int) $left > (int) $right) {
                    $fail('The left value cannot be greater than the right value.');
                }
            },
        ];
        return parent::__construct($query, $request, $attributes, $cookies, $files, $server, $content);
    }
    
    public function authorize(): bool{
        return true;
    }
}
