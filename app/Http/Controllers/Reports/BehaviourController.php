<?php

namespace App\Http\Controllers\Reports;

use App\Http\Controllers\Controller;
use App\Http\Controllers\IController;
use App\Http\Requests\Reports\BehaviourRequest;
use App\Http\Resources\Reports\BehaviourResource;
use App\Models\Reports\Behaviour;

class BehaviourController extends Controller implements IController
{
    public function __construct(){
        $rule = new BehaviourRequest();
        parent::__construct(
            model: Behaviour::class,
            resource: BehaviourResource::class,
            createRule: $rule->createRules(),
            updateRule: $rule->updateRules(),
            findRule: [
                'behaviourId' => [],
                'reportId' => [],
                'termId' => [],
            ],
            listRule: self::SAME_AS_FIND_RULE,
            searchRule: self::SAME_AS_FIND_RULE
        );
    }
}