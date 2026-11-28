<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Controllers\IController;
use App\Http\Requests\TermRequest;
use App\Http\Resources\TermResource;
use App\Models\Term;

class TermController extends Controller implements IController
{
    public function __construct(){
        $rule = new TermRequest();
        parent::__construct(
            model: Term::class,
            resource: TermResource::class,
            createRule: self::CREATE_RULE_OFF,
            updateRule: $rule->updateRules(),
            deleteRule: self::SAME_AS_CRATE_RULE,
            findRule: [
                'termId' => [],
                'value' => [],
                'label' => [],
            ],
            listRule: self::SAME_AS_FIND_RULE,
            searchRule: self::SAME_AS_FIND_RULE
        );
    }

    public function create(Request $request){
        
    }

    public function delete(Request $request){
        
    }
}