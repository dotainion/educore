<?php

namespace Database\Seeders;

use App\Models\Subject;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class SubjectSeeder extends Seeder
{
    const LANGUAGE = 'Language';
    const GENERAL_STUDIES = 'General Studies';
    const SCIENCE = 'Science';
    const BUSINESS = 'Business';
    const TECHNICAL = 'Technical';

    protected array $subjects = [
        [
            'category' => self::LANGUAGE,
            'sections' => [
                ['code' => 'ENG',  'name' => 'English Language', 'status' => 'active'],
                ['code' => 'LIT',  'name' => 'English Literature', 'status' => 'active'],
                ['code' => 'FRE',  'name' => 'French', 'status' => 'active'],
                ['code' => 'SPA',  'name' => 'Spanish', 'status' => 'active'],
            ],
        ],[
            'category' => self::GENERAL_STUDIES,
            'sections' => [
                ['code' => 'HIS',  'name' => 'History', 'status' => 'active'],
                ['code' => 'SST',  'name' => 'Social Studies', 'status' => 'active'],
                ['code' => 'GEO',  'name' => 'Geography', 'status' => 'active'],
                ['code' => 'REL',  'name' => 'Religious Education', 'status' => 'active'],
            ],
        ],[
            'category' => self::SCIENCE,
            'sections' => [
                ['code' => 'MAT',  'name' => 'Mathematics', 'status' => 'active'],
                ['code' => 'AGS',  'name' => 'Agricultural Science', 'status' => 'active'],
                ['code' => 'ISC',  'name' => 'Integrated Science', 'status' => 'active'],
                ['code' => 'BIO',  'name' => 'Biology', 'status' => 'active'],
                ['code' => 'HSB',  'name' => 'Human & Social Biology', 'status' => 'active'],
                ['code' => 'PHY',  'name' => 'Physics', 'status' => 'active'],
                ['code' => 'CHE',  'name' => 'Chemistry', 'status' => 'active'],
                ['code' => 'PED',  'name' => 'Physical Education', 'status' => 'active'],
            ],
        ],[
            'category' => self::BUSINESS,
            'sections' => [
                ['code' => 'POB',  'name' => 'Principles of Business', 'status' => 'active'],
                ['code' => 'POA',  'name' => 'Principles of Accounts', 'status' => 'active'],
                ['code' => 'OA',   'name' => 'Office Administration', 'status' => 'active'],
                ['code' => 'ECO',  'name' => 'Economics', 'status' => 'active'],
                ['code' => 'EDPM', 'name' => 'Electronic Document Preparation & Management', 'status' => 'active'],
            ],
        ],[
            'category' => self::TECHNICAL,
            'sections' => [
                ['code' => 'IT',   'name' => 'Information Technology', 'status' => 'active'],
                ['code' => 'TD',   'name' => 'Technical Drawing', 'status' => 'active'],
                ['code' => 'BFT',  'name' => 'Building & Furniture Technology', 'status' => 'active'],
                ['code' => 'VA',   'name' => 'Visual Art', 'status' => 'active'],
                ['code' => 'FNH',  'name' => 'Food, Nutrition & Health', 'status' => 'active'],
                ['code' => 'CTF',  'name' => 'Clothing, Textile & Fashion', 'status' => 'active'],
                ['code' => 'FRM',  'name' => 'Family & Resource Management', 'status' => 'active'],
            ]
        ]
    ];

    public function run(): void
    {
        foreach ($this->subjects as $rows) {
            foreach($rows['sections'] as $subject){
                Subject::updateOrCreate(
                    ['code' => $subject['code']],
                    array_merge($subject, [
                        'subjectId' => (string) Str::uuid(),
                        'category' => $rows['category']
                    ])
                );
            }
        }
    }
}