<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Concerns\CreatesTestCategories;
use Tests\TestCase;

class SearchApiTest extends TestCase
{
    use CreatesTestCategories;
    use RefreshDatabase;

    public function test_search_returns_matching_categories(): void
    {
        $this->createMacCategoryTree();

        $response = $this->getJson('/api/search?q=mac');

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonFragment(['slug' => 'mac', 'name' => 'Mac']);
    }

    public function test_search_requires_query_at_least_three_characters(): void
    {
        $this->getJson('/api/search?q=ab')
            ->assertUnprocessable();

        $this->getJson('/api/search')
            ->assertUnprocessable();
    }
}