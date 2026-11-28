<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class GradeResource extends JsonResource
{
    protected string $type = 'grade';

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->gradeId,
            'type' => $this->type,
            'attributes' => [
                'studentId' => $this->studentId,
                'subjectId' => $this->subjectId,
                'termId' => $this->termId,
                'academicYear' => $this->academicYear,
                'grade' => $this->grade,
                'createdAt' => $this->created_at,
                'updatedAt' => $this->updated_at,
            ]
        ];
    }
}