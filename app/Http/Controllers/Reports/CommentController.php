<?php

namespace App\Http\Controllers\Reports;

use App\Http\Controllers\Controller;
use App\Http\Controllers\IController;
use App\Http\Requests\Reports\CommentRequest;
use App\Http\Resources\Reports\CommentResource;
use App\Models\Reports\Comment;

class CommentController extends Controller implements IController
{
    public function __construct(){
        $rule = new CommentRequest();
        parent::__construct(
            model: Comment::class,
            resource: CommentResource::class,
            createRule: $rule->createRules(),
            updateRule: $rule->updateRules(),
            findRule: [
                'commentId' => [],
                'reportId' => [],
                'termId' => [],
                'promotionStatus' => [],
            ],
            listRule: self::SAME_AS_FIND_RULE,
            searchRule: self::SAME_AS_FIND_RULE
        );
    }
}