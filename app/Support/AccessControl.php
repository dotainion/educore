<?php

namespace App\Support;

use Illuminate\Support\Facades\Auth;

class AccessControl extends Authorize
{
    const SUPER_ADMIN = 'Super Administrator';
    const SCHOOL_ADMIN = 'School Administrator';
    const PRINCIPAL = 'Principal';
    const VICE_PRINCIPAL = 'Vice Principal';
    const DEAN = 'Dean';
    const HEAD_OF_DEPARTMENT = 'Head of Department';
    const TEACHER = 'Teacher';

    protected static array $groups = [
        'users' => ['view', 'create', 'update', 'delete'],
        'students' => ['view', 'create', 'update', 'delete'],
        'guardians' => ['view', 'create', 'update', 'delete'],
        'contacts' => ['view', 'create', 'update', 'delete'],
        'addresses' => ['view', 'create', 'update', 'delete'],
        'medical' => ['view', 'create', 'update', 'delete'],
        'classes' => ['view', 'create', 'update', 'delete'],
        'subjects' => ['view', 'create', 'update', 'delete'],
        'terms' => ['view', 'create', 'update', 'delete'],
        'grades' => ['view', 'create', 'update', 'delete', 'export'],
        'scores' => ['view', 'create', 'update', 'delete', 'export'],
        'reports' => ['view', 'create', 'update', 'delete', 'approve', 'download', 'print'],
        'behaviour' => ['view', 'create', 'update', 'delete'],
        'comments' => ['view', 'create', 'update', 'delete'],
        'approvals' => ['view', 'create', 'update', 'delete', 'approve'],
        'notes' => ['view', 'create', 'update', 'delete'],
        'documents' => ['view', 'create', 'update', 'delete', 'download'],
        'roles' => ['view', 'create', 'update', 'delete', 'assign'],
        'permissions' => ['view'],
        'activity_logs' => ['view'],
    ];

    protected static array $roleModules = [
        self::SCHOOL_ADMIN => [
            'users' => ['view', 'create', 'update', 'delete'],
            'students' => ['view', 'create', 'update', 'delete'],
            'guardians' => ['view', 'create', 'update', 'delete'],
            'contacts' => ['view', 'create', 'update', 'delete'],
            'addresses' => ['view', 'create', 'update', 'delete'],
            'medical' => ['view', 'create', 'update', 'delete'],
            'classes' => ['view', 'create', 'update', 'delete'],
            'subjects' => ['view', 'create', 'update', 'delete'],
            'terms' => ['view', 'create', 'update', 'delete'],
            'grades' => ['view', 'create', 'update', 'delete', 'export'],
            'scores' => ['view', 'create', 'update', 'delete', 'export'],
            'reports' => ['view', 'create', 'update', 'delete', 'approve', 'download', 'print'],
            'behaviour' => ['view', 'create', 'update', 'delete'],
            'comments' => ['view', 'create', 'update', 'delete'],
            'approvals' => ['view', 'create', 'update', 'delete', 'approve'],
            'notes' => ['view', 'create', 'update', 'delete'],
            'documents' => ['view', 'create', 'update', 'delete', 'download'],
            'activity_logs' => ['view'],
        ],
        self::PRINCIPAL => [
            'users' => ['view'],
            'students' => ['view'],
            'guardians' => ['view'],
            'classes' => ['view'],
            'subjects' => ['view'],
            'terms' => ['view'],
            'grades' => ['view'],
            'scores' => ['view'],
            'reports' => ['view', 'create', 'update', 'delete', 'approve'],
            'behaviour' => ['view'],
            'comments' => ['view', 'create', 'update'],
            'approvals' => ['view', 'approve'],
            'notes' => ['view'],
            'documents' => ['view', 'download'],
            'activity_logs' => ['view'],
        ],
        self::VICE_PRINCIPAL => [
            'users' => ['view'],
            'students' => ['view'],
            'guardians' => ['view'],
            'classes' => ['view'],
            'subjects' => ['view'],
            'terms' => ['view'],
            'grades' => ['view'],
            'scores' => ['view'],
            'reports' => ['view', 'create', 'update', 'approve'],
            'behaviour' => ['view'],
            'comments' => ['view', 'create', 'update'],
            'approvals' => ['view', 'approve'],
            'notes' => ['view'],
            'documents' => ['view', 'download'],
        ],
        self::DEAN => [
            'students' => ['view', 'update'],
            'guardians' => ['view'],
            'contacts' => ['view'],
            'classes' => ['view'],
            'behaviour' => ['view', 'create', 'update', 'delete'],
            'reports' => ['view'],
            'comments' => ['view', 'create', 'update'],
            'notes' => ['view', 'create', 'update', 'delete'],
            'documents' => ['view', 'download'],
        ],
        self::HEAD_OF_DEPARTMENT => [
            'students' => ['view'],
            'classes' => ['view'],
            'subjects' => ['view'],
            'terms' => ['view'],
            'grades' => ['view', 'create', 'update'],
            'scores' => ['view', 'create', 'update'],
            'reports' => ['view'],
            'behaviour' => ['view'],
            'comments' => ['view', 'create', 'update'],
            'notes' => ['view'],
            'documents' => ['view', 'download'],
        ],
        self::TEACHER => [
            'students' => ['view'],
            'guardians' => ['view'],
            'contacts' => ['view'],
            'classes' => ['view'],
            'subjects' => ['view'],
            'terms' => ['view'],
            'grades' => ['view', 'create', 'update'],
            'scores' => ['view', 'create', 'update'],
            'reports' => ['view', 'create', 'update'],
            'behaviour' => ['view', 'create', 'update'],
            'comments' => ['view', 'create', 'update'],
            'notes' => ['view', 'create', 'update'],
            'documents' => ['view', 'create', 'download'],
        ],
    ];

    public static function groups(): array
    {
        return self::$groups;
    }

    public static function permissions(): array
    {
        $permissions = [];

        foreach (self::$groups as $module => $actions) {
            foreach ($actions as $action) {
                $permissions[] = "{$module}.{$action}";
            }
        }

        return $permissions;
    }

    public static function roles(): array
    {
        $roles = [
            self::SUPER_ADMIN => self::permissions(),
        ];

        foreach (self::$roleModules as $role => $modules) {
            $roles[$role] = self::expand($modules);
        }

        return $roles;
    }

    protected static function expand(array $modules): array
    {
        $permissions = [];

        foreach ($modules as $module => $actions) {
            foreach ($actions as $action) {
                $permissions[] = "{$module}.{$action}";
            }
        }

        return $permissions;
    }

    public static function checkAuthorization(string $module): bool
    {
        $request = request();
        $method = $request->method();

        $uri = $request->route()?->uri() ?? '';
        $lastSegment = last(explode('/', trim($uri, '/')));

        $customActions = [
            'download',
            'export',
            'print',
            'approve',
            'assign',
        ];

        if (in_array($lastSegment, $customActions, true)) {
            $action = $lastSegment;
        } else {
            $action = match ($method) {
                'POST' => 'create',
                'PUT', 'PATCH' => 'update',
                'DELETE' => 'delete',
                'GET' => 'view',
                default => null,
            };
        }

        return $action
            ? (Auth::user()?->can("{$module}.{$action}") ?? false)
            : false;
    }
}
