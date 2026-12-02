<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $roles = Role::all();

        if ($roles->isEmpty()) {
            $this->command->warn('No roles found. Please seed the roles first.');
            return;
        }

        $users = [
            ['firstName' => 'John', 'lastName' => 'Smith', 'email' => 'john.smith@example.com'],
            ['firstName' => 'Mary', 'lastName' => 'James', 'email' => 'mary.james@example.com'],
            ['firstName' => 'David', 'lastName' => 'Brown', 'email' => 'david.brown@example.com'],
            ['firstName' => 'Sarah', 'lastName' => 'Thomas', 'email' => 'sarah.thomas@example.com'],
            ['firstName' => 'Michael', 'lastName' => 'Wilson', 'email' => 'michael.wilson@example.com'],
            ['firstName' => 'Linda', 'lastName' => 'Charles', 'email' => 'linda.charles@example.com'],
            ['firstName' => 'James', 'lastName' => 'Williams', 'email' => 'james.williams@example.com'],
            ['firstName' => 'Patricia', 'lastName' => 'Johnson', 'email' => 'patricia.johnson@example.com'],
            ['firstName' => 'Robert', 'lastName' => 'Taylor', 'email' => 'robert.taylor@example.com'],
            ['firstName' => 'Jennifer', 'lastName' => 'Anderson', 'email' => 'jennifer.anderson@example.com'],
            ['firstName' => 'William', 'lastName' => 'Thomas', 'email' => 'william.thomas@example.com'],
            ['firstName' => 'Elizabeth', 'lastName' => 'Clarke', 'email' => 'elizabeth.clarke@example.com'],
            ['firstName' => 'Daniel', 'lastName' => 'Francis', 'email' => 'daniel.francis@example.com'],
            ['firstName' => 'Michelle', 'lastName' => 'Baptiste', 'email' => 'michelle.baptiste@example.com'],
            ['firstName' => 'Anthony', 'lastName' => 'Williams', 'email' => 'anthony.williams@example.com'],
        ];

        foreach ($users as $index => $data) {
            $user = User::updateOrCreate(
                ['email' => $data['email']],
                [
                    ...$data,
                    'password' => Hash::make('User1234#'),
                    'gender' => fake()->randomElement(['male', 'female']),
                ]
            );

            $user->assignRole($roles[$index % $roles->count()]);
        }
    }
}