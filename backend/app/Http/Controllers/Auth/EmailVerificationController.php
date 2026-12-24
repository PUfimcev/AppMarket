<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Services\ApiResponse;
use App\Models\User;
use Illuminate\Auth\Events\Verified;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EmailVerificationController extends Controller
{
    public function verify(Request $request, string $id, string $hash): JsonResponse
    {
        $user = User::findOrFail($id);

        if (! hash_equals($hash, sha1($user->getEmailForVerification()))) {
            return ApiResponse::error('Invalid verification link', 403);
        }

        if (! $request->hasValidSignature()) {
            return ApiResponse::error('Verification link expired or invalid', 403);
        }

        if ($user->hasVerifiedEmail()) {
            return ApiResponse::success(null, 'Email already verified');
        }

        $user->markEmailAsVerified();
        event(new Verified($user));

        return ApiResponse::success(null, 'Email verified successfully');
    }

    public function resend(Request $request): JsonResponse
    {
        $user = $request->user();

        if ($user->hasVerifiedEmail()) {
            return ApiResponse::success('Email already verified');
        }

        $user->sendEmailVerificationNotification();

        return ApiResponse::success(null, "Verification link sent $user->email");
    }
}
