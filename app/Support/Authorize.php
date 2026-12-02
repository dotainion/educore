<?php

namespace App\Support;

use Illuminate\Support\Facades\Auth;

abstract class Authorize
{
    abstract public static function checkAuthorization(string $module): bool;

    public static function user(): bool{
        return self::checkAuthorization('users');
    }

    public static function student(): bool{
        return self::checkAuthorization('students');
    }

    public static function role(): bool{
        return self::checkAuthorization('roles');
    }

    public static function permission(): bool{
        return self::checkAuthorization('permissions');
    }

    public static function grade(): bool{
        return self::checkAuthorization('grades');
    }

    public static function report(): bool{
        return self::checkAuthorization('reports');
    }

    public static function document(): bool{
        return self::checkAuthorization('documents');
    }

    public static function assignRole(): bool{
        return Auth::user()?->can('roles.assign') ?? false;
    }
}
