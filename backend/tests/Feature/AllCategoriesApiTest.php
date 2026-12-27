<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Concerns\CreatesTestCategories;
use Tests\TestCase;

class AllCategoriesApiTest extends TestCase
{
    use CreatesTestCategories;
    use RefreshDatabase;

    public function test_categories_index_returns_root_categories(): void
    {
        ['parent' => $parent] = $this->createMacCategoryTree();

        $this->getJson('/api/categories')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.0.name', 'Mac')
            ->assertJsonPath('data.0.slug', $parent->slug);
    }
}