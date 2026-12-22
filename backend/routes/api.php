<?php

use App\Http\Controllers\Api\CategoriesApiController;
use App\Http\Controllers\Api\CategoryApiController;
use App\Http\Controllers\Api\SearchApiController;
use App\Http\Controllers\Api\SuggestedSearchApiController;
use App\Http\Controllers\Auth\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register'])->name('register')->middleware('throttle:5,1');
    Route::post('login', [AuthController::class, 'login'])->name('login')->middleware('throttle:5,1');
    Route::post('logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
});

Route::get('categories', CategoriesApiController::class);
Route::get('suggestedsearch', SuggestedSearchApiController::class)->middleware('throttle:search');
Route::get('search', SearchApiController::class)->middleware('throttle:search');
Route::get('{category:slug}', CategoryApiController::class);

