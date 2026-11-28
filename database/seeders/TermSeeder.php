<?php

namespace Database\Seeders;

use App\Models\Term;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TermSeeder extends Seeder
{
    protected array $terms = [
        ['label' => 'Michaelmas', 'value' => 'term1'],
        ['label' => 'Hilary', 'value' => 'term2'],
        ['label' => 'Trinity', 'value' => 'term3'],
    ];

    public function run(): void
    {
        foreach ($this->terms as $term) {
            Term::updateOrCreate(
                ['value' => $term['value']],
                [
                    'termId' => (string) Str::uuid(),
                    'label' => $term['label']
                ]
            );
        }
    }
}