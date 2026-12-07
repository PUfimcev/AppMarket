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

        $payload = Cache::flexible(
            "api:category:{$category->slug}",
            [now()->addSeconds(30), now()->addSeconds(60)],
            function () use ($category) {
                $category->loadMissing(
                    $category->parent_id === null
                        ? ['children.images', 'images']
                        : ['parent', 'images']
                );

                return CategoryResource::make($category)->resolve(request());
            },
            ['seconds' => 10]
        );

        return ApiResponse::success($payload);
    }
}
