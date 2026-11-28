<?php

namespace App\Http\Resources\Reports;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ApprovalResource extends JsonResource
{
    protected string $type = 'approval';

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->approvalId,
            'type' => $this->type,
            'attributes' => [
                'reportId' => $this->reportId,
                'termId' => $this->termId,
                'teacher1Signature' => $this->teacher1Signature,
                'teacher2Signature' => $this->teacher2Signature,
                'principalSignature' => $this->principalSignature,
                'deanSignature' => $this->type,
                'createdAt' => $this->created_at,
                'updatedAt' => $this->updated_at,
            ]
        ];
    }
}