<?php

namespace Database\Seeders;

use App\Models\Grade;
use App\Models\Student;
use App\Models\Subject;
use App\Models\Term;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class GradeSeeder extends Seeder
{
    public function run(): void
    {
        $students = Student::all();
        $subjects = Subject::all();
        $terms = Term::all();

        foreach ($students as $student) {
            foreach ($subjects as $subject) {
                foreach ($terms as $term) {
                    Grade::firstOrCreate([
                        'studentId' => $student->studentId,
                        'subjectId' => $subject->subjectId,
                        'termId' => $term->termId,
                        'academicYear' => $this->academicYear(),
                    ],[
                        'gradeId' => (string) Str::uuid(),
                        'grade' => random_int(40, 100),
                    ]);
                }
            }
        }
    }
    
    private function academicYear(): string{
        return date('Y') . ' - ' . (date('Y') + 1);
    }
}