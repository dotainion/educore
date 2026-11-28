<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Controllers\IController;
use App\Http\Requests\ScoreRequest;
use App\Http\Resources\ScoreResource;
use App\Models\Score;

class ScoreController extends Controller implements IController
{
    public function __construct(){
        $rule = new ScoreRequest();
        parent::__construct(
            model: Score::class,
            resource: ScoreResource::class,
            createRule: $rule->createRules(),
            updateRule: $rule->updateRules(),
            findRule: [
                'scoreId' => [],
                'createdById' => [],
                'referenceId' => [],
                'reportId' => [],
                'max' => [],
                'min' => [],
                'status' => [],
            ],
            listRule: self::SAME_AS_FIND_RULE,
            searchRule: self::SAME_AS_FIND_RULE
        );
    }
}