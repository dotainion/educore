<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    protected array $production = [
        RolePermissionSeeder::class,
        AdminAccountSeeder::class,
        TermSeeder::class,
    ];
    protected array $development = [
        ClassFormSeeder::class,
        StudentSeeder::class,
        SubjectSeeder::class,
        GradeSeeder::class,
        ReportSeeder::class,
        UserSeeder::class,
    ];

    private function seeders(): array{
        if(app()->environment('local')){
            return [
                ...$this->production,
                ...$this->development
            ];
        }
        return $this->production;
    }

    public function run(): void
    {
        $this->command->info('Starting to seed records.');
        
        DB::transaction(function(){
            $this->call($this->seeders());
        });

        $this->command->info('All Seeder seeded successfully.');
    }
}
