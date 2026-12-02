<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\URL;

class DocumentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->documentId,
            'type' => 'document',
            'attributes' => [
                'type' => $this->type,
                'originalName' => $this->originalName,
                'fileName' => $this->fileName,
                'mimeType' => $this->mimeType,
                'size' => $this->size,
                'path' => $this->path,
                'note' => $this->note,
                'createdAt' => $this->created_at,
                'updatedAt' => $this->updated_at,
                'url' => URL::temporarySignedRoute(
                    'documents.show',
                    now()->addMinutes(30),
                    ['documentId' => $this->documentId]
                ),
                'downloadUrl' => URL::temporarySignedRoute(
                    'documents.download',
                    now()->addMinutes(30),
                    ['documentId' => $this->documentId]
                ),
            ]
        ];
    }
}

