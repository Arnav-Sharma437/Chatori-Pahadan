<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request): array
    {
        $data = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $user = User::where('email', $data['email'])->first();

        if (! $user || ! Hash::check($data['password'], $user->password)) {
            abort(422, 'These credentials do not match our records.');
        }

        if (! $user->isAdmin()) {
            abort(403, 'Admin access is required.');
        }

        return [
            'token' => $user->createToken('admin')->plainTextToken,
            'user' => new UserResource($user),
        ];
    }

    public function me(Request $request): UserResource
    {
        return new UserResource($request->user());
    }

    public function logout(Request $request): array
    {
        $request->user()?->currentAccessToken()?->delete();

        return ['message' => 'Logged out.'];
    }
}
