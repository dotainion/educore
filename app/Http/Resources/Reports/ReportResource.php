<?php

namespace App\Http\Resources\Reports;

use App\Http\Resources\StudentResource;
use App\Http\Resources\TermResource;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ReportResource extends JsonResource
{
    protected string $type = 'report';

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->reportId,
            'type' => $this->type,
            'attributes' => [
                'studentId' => $this->studentId,
                'termId' => $this->termId,
                'createdById' => $this->createdById,
                'academicYear' => $this->academicYear,
                'subjectsPassed' => $this->subjectsPassed,
                'promotionStatus' => $this->promotionStatus,
                'status' => $this->status,
                'term' => new TermResource($this->whenLoaded('term')),
                'student' => new StudentResource($this->whenLoaded('student')),
                'createdAt' => $this->created_at,
                'updatedAt' => $this->updated_at,
            ]
        ];
    }
}