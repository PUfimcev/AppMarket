<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Concerns\CreatesTestCategories;
use Tests\TestCase;

class CategoryApiTest extends TestCase
{
    use CreatesTestCategories;
    use RefreshDatabase;

    public function test_category_api_returns_parent_and_child(): void
    {
        ['parent' => $parent, 'child' => $child] = $this->createMacCategoryTree();

        $this->getJson('/api/'.$parent->slug)
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.slug', $parent->slug)
            ->assertJsonPath('data.name', $parent->name)
            ->assertJsonCount(1, 'data.children')
            ->assertJsonPath('data.children.0.slug', $child->slug);

        $this->getJson('/api/'.$child->slug)
            ->assertOk()
            ->assertJson([
                'success' => true,
                'data' => [
                    'slug' => $child->slug,
                    'parent_slug' => $parent->slug,
                ],
            ]);
    }

    public function test_category_api_returns_not_found_for_unknown_slug(): void
    {
        $this->getJson('/api/does-not-exist')
            ->assertNotFound();
    }
}