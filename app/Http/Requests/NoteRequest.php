<?php

namespace App\Http\Requests;

class NoteRequest extends BaseRequest
{
    protected array $rules = [
        'userId' => [],
        'referenceId' => [],
        'title' => [],
        'description' => [],
        'category' => ['in:academic,behaviour,attendance,social development,health & wellbeing,parent communication,achievement,incident,follow-up,general'],
        'visibility' => ['in:private,shared'],
        'status' => ['in:active,archived'],
    ];
    protected array $create_only_rules = [
        'createdById' => ['required', 'string'],
    ];
    protected array $update_only_rules = [
        'noteId' => ['required', 'string'],
    ];
    protected array $required = [
        'userId',
        'createdById',
        'category',
        'status',
    ];
    
    public function authorize(): bool{
        return true;
    }
}
