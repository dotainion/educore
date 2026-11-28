<?php

namespace App\Http\Resources\Reports;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BehaviourResource extends JsonResource
{
    protected string $type = 'behaviour';

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->behaviourId,
            'type' => $this->type,
            'attributes' => [
                'reportId' => $this->reportId,
                'termId' => $this->termId,

                'sessions' => $this->sessions,
                'absent' => $this->absent,
                'late' => $this->late,

                'attitudeToAuthority' => $this->attitudeToAuthority,
                'responsibility' => $this->responsibility,
                'coOperation' => $this->coOperation,
                'attitudeToCorrection' => $this->attitudeToCorrection,
                'leadership' => $this->leadership,
                'deportment' => $this->deportment,
                'sociability' => $this->sociability,
                'initiative' => $this->initiative,
                'conflictManagement' => $this->conflictManagement,
                'application' => $this->application,
                'createdAt' => $this->created_at,
                'updatedAt' => $this->updated_at,
            ]
        ];
    }
}