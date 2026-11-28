<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ScoreResource extends JsonResource
{
    protected string $type = 'score';

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->scoreId,
            'type' => $this->type,
            'attributes' => [
                'createdById' => $this->createdById,
                'referenceId' => $this->referenceId,
                'reportId' => $this->reportId,
                'title' => $this->title,
                'max' => $this->max,
                'min' => $this->min,
                'status' => $this->status,
                'createdAt' => $this->created_at,
                'updatedAt' => $this->updated_at,
            ]
        ];
    }
}