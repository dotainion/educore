<?php

namespace App\Http\Controllers\Reports;

use App\Http\Controllers\Controller;
use App\Http\Controllers\IController;
use App\Http\Requests\Reports\ApprovalRequest;
use App\Http\Resources\Reports\ApprovalResource;
use App\Models\Reports\Approval;

class ApprovalController extends Controller implements IController
{
    public function __construct(){
        $rule = new ApprovalRequest();
        parent::__construct(
            model: Approval::class,
            resource: ApprovalResource::class,
            createRule: $rule->createRules(),
            updateRule: $rule->updateRules(),
            findRule: [
                'approvalId' => [],
                'reportId' => [],
                'termId' => [],
            ],
            listRule: self::SAME_AS_FIND_RULE,
            searchRule: self::SAME_AS_FIND_RULE
        );
    }
}