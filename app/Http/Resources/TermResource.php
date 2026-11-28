<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TermResource extends JsonResource
{
    protected string $type = 'term';

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->termId,
            'type' => $this->type,
            'attributes' => [
                'label' => $this->label,
                'value' => $this->value,
                'createdAt' => $this->created_at,
                'updatedAt' => $this->updated_at,
            ]
        ];
    }
}