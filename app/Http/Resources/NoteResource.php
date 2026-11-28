<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class NoteResource extends JsonResource
{
    protected string $type = 'note';

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->noteId,
            'type' => $this->type,
            'attributes' => [
                'studentId' => $this->studentId,
                'createdById' => $this->createdById,
                'title' => $this->title,
                'description' => $this->description,
                'category' => $this->category,
                'visibility' => $this->visibility,
                'status' => $this->status,
                'createdAt' => $this->created_at,
                'updatedAt' => $this->updated_at,
            ]
        ];
    }
}