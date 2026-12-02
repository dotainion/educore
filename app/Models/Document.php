<?php

namespace App\Models;

use App\Models\ActivityLogTrait;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Document extends Model
{
    use ActivityLogTrait, SoftDeletes, HasUuids;

    protected $primaryKey = 'documentId';
    public $incrementing = false;
    protected $keyType = 'string';

    // ✅ AUTO LOAD ROLES
    protected $with = [];

    protected $fillable = [
        'documentId',
        'referenceId',
        'createdById',
        'type',
        'originalName',
        'fileName',
        'path',
        'mimeType',
        'size',
        'note',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'verified' => 'boolean'
    ];

    public function uniqueIds(){
        return [
            'documentId',
            'referenceId',
            'createdById',
        ];
    }
}
