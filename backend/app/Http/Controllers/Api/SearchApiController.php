<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\SearchRequest;
use App\Http\Resources\CategoriesResource;
use App\Http\Services\ApiResponse;
use App\Models\Category;
use Dedoc\Scramble\Attributes\QueryParameter;
use Illuminate\Http\JsonResponse;

class SearchApiController extends Controller
{
    #[QueryParameter('q', description: 'Search text (category name, slug)', required: true, example: 'games')]
    public function __invoke(SearchRequest $request): JsonResponse
    {
        $query = trim($request->validated('q'));

        $result = Category::search($query)->options(['matchingStrategy' => 'all'])->get();

        if ($result->isEmpty()) {
            return ApiResponse::error('No categories found', 404);
        }

        return ApiResponse::success(CategoriesResource::collection($result)->resolve($request));
    }
}
