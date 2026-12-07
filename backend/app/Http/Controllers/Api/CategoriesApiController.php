<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CategoryResource;
use App\Http\Services\ApiResponse;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class CategoriesApiController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(): JsonResponse
    {
        $payload = Cache::flexible(
            'api:categories',
            [now()->addSeconds(30), now()->addSeconds(60)],
            function () {
                $categories = Category::with('children.images')
                    ->whereNull('parent_id')
                    ->orderBy('id')
                    ->get();

                return CategoryResource::collection($categories)->resolve(request());
            },
            ['seconds' => 10]
        );

        return ApiResponse::success($payload);
    }
}
