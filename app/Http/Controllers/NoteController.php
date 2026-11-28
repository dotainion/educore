<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Controllers\IController;
use App\Http\Requests\NoteRequest;
use App\Http\Resources\NoteResource;
use App\Models\Note;

class NoteController extends Controller implements IController
{
    public function __construct(){
        $rule = new NoteRequest();
        parent::__construct(
            model: Note::class,
            resource: NoteResource::class,
            createRule: $rule->createRules(),
            updateRule: $rule->updateRules(),
            findRule: [
                'noteId' => [],
                'userId' => [],
                'createdById' => [],
                'referenceId' => [],
                'category' => [],
                'visibility' => [],
                'status' => [],
            ],
            listRule: self::SAME_AS_FIND_RULE,
            searchRule: self::SAME_AS_FIND_RULE
        );
    }
}