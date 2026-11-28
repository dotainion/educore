<?php

namespace App\Http\Resources\Reports;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CommentResource extends JsonResource
{
    protected string $type = 'comment';

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->commentId,
            'type' => $this->type,
            'attributes' => [
                'reportId' => $this->reportId,
                'termId' => $this->termId,
                'teacherComment' => $this->teacherComment,
                'deanComments' => $this->deanComments,
                'createdAt' => $this->created_at,
                'updatedAt' => $this->updated_at,
            ]
        ];
    }
}