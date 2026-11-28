<?php

namespace App\Http\Requests\Reports;

use App\Http\Requests\BaseRequest;

class BehaviourRequest extends BaseRequest
{
    protected array $rules = [
        'reportId' => [],
        'termId' => [],

        'sessions' => ['string', 'max:255'],
        'absent' => ['string', 'max:255'],
        'late' => ['string', 'max:255'],

        'attitudeToAuthority' => ['string', 'max:255'],
        'responsibility' => ['string', 'max:255'],
        'coOperation' => ['string', 'max:255'],
        'attitudeToCorrection' => ['string', 'max:255'],
        'leadership' => ['string', 'max:255'],
        'deportment' => ['string', 'max:255'],
        'sociability' => ['string', 'max:255'],
        'initiative' => ['string', 'max:255'],
        'conflictManagement' => ['string', 'max:255'],
        'application' => ['string', 'max:255'],
    ];
    protected array $update_only_rules = [
        'behaviourId' => ['required', 'string'],
    ];
    protected array $required = [
        'reportId',
        'termId',

        'sessions',
        'absent',
        'late',

        'attitudeToAuthority',
        'responsibility',
        'coOperation',
        'attitudeToCorrection',
        'leadership',
        'deportment',
        'sociability',
        'initiative',
        'conflictManagement',
        'application',
    ];
    
    public function authorize(): bool{
        return true;
    }
}
