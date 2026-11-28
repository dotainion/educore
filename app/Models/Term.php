<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;

class Term extends Model
{
    use HasUuids, SoftDeletes;

    protected $primaryKey = 'termId';

    protected $guarded = [];
    protected $guard_name = 'sanctum';

    protected $fillable = [
        'termId',
        'label',
        'value',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function uniqueIds(){
        return [
            'termId',
        ];
    }
}