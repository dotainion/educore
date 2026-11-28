<?php

namespace App\Http\Controllers\Reports;

use App\Http\Controllers\Controller;
use App\Http\Controllers\IController;
use App\Http\Requests\Reports\ReportRequest;
use App\Http\Resources\Reports\ReportResource;
use App\Models\Reports\Report;

class ReportController extends Controller implements IController
{
    public function __construct(){
        $rule = new ReportRequest();
        parent::__construct(
            model: Report::class,
            resource: ReportResource::class,
            createRule: $rule->createRules(),
            updateRule: $rule->updateRules(),
            findRule: [
                'reportId' => [],
                'studentId' => [],
                'termId' => [],
                'createdById' => [],
                'academicYear' => [],
                'subjectsPassed' => [],
                'promotionStatus' => [],
                'status' => []
            ],
            listRule: self::SAME_AS_FIND_RULE,
            searchRule: self::SAME_AS_FIND_RULE
        );
    }
}