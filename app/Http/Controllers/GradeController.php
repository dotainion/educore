<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Controllers\IController;
use App\Http\Requests\GradeRequest;
use App\Http\Resources\GradeResource;
use App\Models\Grade;

class GradeController extends Controller implements IController
{
    public function __construct(){
        $rule = new GradeRequest();
        parent::__construct(
            model: Grade::class,
            resource: GradeResource::class,
            createRule: $rule->createRules(),
            updateRule: $rule->updateRules(),
            findRule: [
                'gradeId' => [],
                'studentId' => [],
                'subjectId' => [],
                'termId' => [],
                'academicYear' => [],
                'grade' => [],
            ],
            listRule: self::SAME_AS_FIND_RULE,
            searchRule: self::SAME_AS_FIND_RULE
        );
    }
}