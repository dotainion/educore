<?php

namespace App\Http\Resources;

use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SubjectResource extends JsonResource
{
    protected string $type = 'subject';

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->subjectId,
            'type' => $this->type,
            'attributes' => [
                'code' => $this->code,
                'name' => $this->name,
                'category' => Str::upper($this->category),
                'description' => $this->description,
                'status' => $this->status,
                'createdAt' => $this->created_at,
                'updatedAt' => $this->updated_at,
            ]
        ];
    }
}