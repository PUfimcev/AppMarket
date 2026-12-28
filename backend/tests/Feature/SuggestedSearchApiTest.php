<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Concerns\CreatesTestCategories;
use Tests\TestCase;

class SuggestedSearchApiTest extends TestCase
{
    use CreatesTestCategories;
    use RefreshDatabase;

    public function test_suggested_search_returns_slug_and_name_only(): void
    {
        $this->createMacCategoryTree();

        $response = $this->getJson('/api/suggestedsearch?q=mac');

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonFragment(['slug' => 'mac', 'name' => 'Mac'])
            ->assertJsonFragment(['slug' => 'macbook-air', 'name' => 'MacBook Air']);

        $first = $response->json('data.0');
        $this->assertArrayHasKey('slug', $first);
        $this->assertArrayHasKey('name', $first);
        $this->assertArrayNotHasKey('description', $first);
    }

    public function test_suggested_search_requires_query_at_least_three_characters(): void
    {
        $this->getJson('/api/suggestedsearch?q=ab')
            ->assertUnprocessable();
    }
}