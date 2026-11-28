<?php

namespace App\Http\Requests;

class TermRequest extends BaseRequest
{
    protected array $rules = [
        'termId' => [],
        'label' => ['string', 'max:255'],
        'value' => ['string', 'max:255'],
    ];
    protected array $required = [
        'termId',
        'label',
        'value',
    ];
    
    public function authorize(): bool{
        return true;
    }
}
