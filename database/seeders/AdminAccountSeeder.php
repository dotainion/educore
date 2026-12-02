<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Support\AccessControl;

class AdminAccountSeeder extends Seeder
{
    public function run(): void
    {
        $role = Role::findByName(AccessControl::SUPER_ADMIN)->first();;

        $user = User::updateOrCreate([
            'email' => env('APP_SUPER_ADMIN_EMAIL'),
        ],[
            'firstName' => 'System',
            'lastName' => 'Admin',
            'email' => env('APP_SUPER_ADMIN_EMAIL'),
            'password' => Hash::make(env('APP_SUPER_ADMIN_PASSWORD')),
            'gender' => 'male',
            'contact' => null,
            'dob' => null,
            'status' => 'active',
        ]);

        if (!$user->hasRole(AccessControl::SUPER_ADMIN)) {
            $user->assignRole($role);
        }

        //$user->syncPermissions(Permission::all());
    }
}