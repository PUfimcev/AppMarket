<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CategoryResource;
use App\Http\Services\ApiResponse;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class CategoryApiController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Category $category): JsonResponse
    {

        $payload = Cache::remember(
            "api:category:v3:{$category->slug}",
            now()->addSeconds(30),
            function () use ($category) {
                $category->loadMissing(
                    $category->parent_id === null
                        ? ['children', 'images']
                        : ['parent', 'images']
                );

                return CategoryResource::make($category)->resolve(request());
            }
        );

        return ApiResponse::success($payload);
    }
}
