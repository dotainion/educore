<?php

namespace App\Http\Controllers\Role;

use App\Http\Controllers\Controller;
use App\Http\Resources\Role\RoleResource;
use App\Models\Role;
use Illuminate\Http\Request;
use App\Models\User;
use App\Support\AccessControl;

class RoleController extends Controller
{
    public function __construct(){
        parent::__construct(
            model: Role::class,
            resource: RoleResource::class,
            createRule: self::CREATE_RULE_OFF,
            updateRule: self::UPDATE_RULE_OFF
        );
        $this->response->setStatusCode(successCode: 201);
    }

    // Assign role to a user
    public function sync(Request $request)
    {
        $request->validate([
            'userId' => 'required|exists:users,userId',
            'role' => 'required|exists:roles,name'
        ]);

        $user = User::find($request->userId);
        $user->assignRole($request->role);

        return $this->response->success(message: 'Role assigned successfully');
    }

    public function unsync(Request $request)
    {
        $request->validate([
            'userId' => 'required|exists:users,userId',
            'role' => 'required|exists:roles,name'
        ]);

        $user = User::find($request->userId);
        $this->preventSuperAdminRoleRemoval($user, $request);
        $user->removeRole($request->role);

        return $this->response->success(message: 'Role removed successfully');
    }

    private function preventSuperAdminRoleRemoval(User $user, Request $request):void{
        if (
            $user->email === env('APP_SUPER_ADMIN_EMAIL') &&
            $request->role === AccessControl::SUPER_ADMIN
        ) {
            abort(403, 'The permanent Super Administrator role cannot be removed.');
        }
    }
}