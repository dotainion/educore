<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;

class Score extends Model
{
    use HasUuids, SoftDeletes;

    protected $primaryKey = 'scoreId';
    protected $guarded = [];
    protected $guard_name = 'sanctum';

    protected $with = [];

    protected $fillable = [
        'scoreId',
        'createdById',
        'referenceId',
        'reportId',
        'title',
        'max',
        'min',
        'status',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function uniqueIds(){
        return [
            'scoreId',
            'createdById',
            'referenceId',
        ];
    }
}