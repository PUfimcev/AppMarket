<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\AuthRequest;
use App\Http\Resources\UserResource;
use App\Http\Services\ApiResponse;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(AuthRequest $request): JsonResponse
    {
        $user = User::create([
            'name' => $request->name ?? strstr($request->email, '@', true),
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        event(new Registered($user));

        Auth::login($user);

        return ApiResponse::success(
            new UserResource($user),
            'User registered successfully. Verify your email address.',
            201
        );
    }

    public function login(AuthRequest $request): JsonResponse
    {
        $credentials = $request->only('email', 'password');
        $isRememberMe = $request->boolean('remember');

        if (! Auth::attempt($credentials, $isRememberMe)) {
            return ApiResponse::error(
                'Invalid email or password. If you have not registered yet, create an account first.',
                401,
            );
        }

        $request->session()->regenerate();

        return ApiResponse::success(
            new UserResource(Auth::user()),
            'Login successful',
        );
    }

    public function logout(Request $request): JsonResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return ApiResponse::success(null, 'Logged out successfully');
    }

    public function user(Request $request): JsonResponse
    {
        return ApiResponse::success(
            new UserResource($request->user()),
            'User retrieved successfully',
        );
    }
}
