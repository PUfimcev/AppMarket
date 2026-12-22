<?php

use App\Http\Controllers\Api\CategoriesApiController;
use App\Http\Controllers\Api\CategoryApiController;
use App\Http\Controllers\Api\SearchApiController;
use App\Http\Controllers\Api\SuggestedSearchApiController;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Auth\EmailVerificationController;
use App\Http\Services\ApiResponse;
use Illuminate\Support\Facades\Route;

Route::get('email/verify/{id}/{hash}', [EmailVerificationController::class, 'verify'])
    ->middleware(['signed', 'throttle:6,1'])
    ->name('verification.verify');

Route::get('email/verify-prompt', fn () => ApiResponse::error('Your email address is not verified.', 403))
    ->name('verification.notice');

Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register'])->name('register')->middleware('throttle:5,1');
    Route::post('login', [AuthController::class, 'login'])->name('login')->middleware('throttle:5,1');

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('user', [AuthController::class, 'user']);
        Route::post('email/resend', [EmailVerificationController::class, 'resend'])
            ->middleware('throttle:6,1')
            ->name('verification.send');
    });
});

Route::get('categories', CategoriesApiController::class);
Route::get('suggestedsearch', SuggestedSearchApiController::class)->middleware('throttle:search');
Route::get('search', SearchApiController::class)->middleware('throttle:search');
Route::get('{category:slug}', CategoryApiController::class);

