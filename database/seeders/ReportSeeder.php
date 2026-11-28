<?php

namespace Database\Seeders;

use App\Models\Reports\Report;
use App\Models\Student;
use App\Models\Term;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ReportSeeder extends Seeder
{
    public function run(): void
    {
        $students = Student::all();
        $users = User::all();
        $terms = Term::all();

        foreach ($students as $student) {
            foreach ($users as $user) {
                foreach ($terms as $term) {
                    Report::firstOrCreate([
                        'studentId' => $student->studentId,
                        'createdById' => $user->userId,
                        'termId' => $term->termId,
                        'academicYear' => $this->academicYear(),
                    ],[
                        'reportId' => (string) Str::uuid(), 
                        'studentId' => $student->studentId,
                        'termId' => $term->termId,
                        'createdById' => $user->userId,
                        'academicYear' => $this->academicYear(),
                        'subjectsPassed' => '12/100',
                        'promotionStatus' => $this->randomItem(['promoted', 'not promoted', 'pending']),
                        'status' => $this->randomItem(['draft', 'published', 'pending', 'pending-review'])
                    ]);
                }
            }
        }
    }
    
    private function academicYear(): string{
        return date('Y') . ' - ' . (date('Y') + 1);
    }

    private function randomItem(array $items): string {
        return $items[array_rand($items)];
    }
}