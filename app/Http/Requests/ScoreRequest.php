<?php

namespace App\Http\Requests;

class ScoreRequest extends BaseRequest
{
    protected array $rules = [
        'referenceId' => [],
        'title' => [],
        'min' => ['required', 'numeric', 'between:0,100'],
        'max' => ['required', 'numeric', 'between:0,100', 'gte:min'],
        'status' => ['in:active,inactive'],
    ];
    protected array $create_only_rules = [
        'createdById' => ['required', 'string'],
        'reportId' => ['required', 'string']
    ];
    protected array $update_only_rules = [
        'scoreId' => ['required', 'string'],
    ];
    protected array $required = [
        'createdById',
        'referenceId',
        'max',
        'min',
    ];
    
    public function authorize(): bool{
        return true;
    }
}
