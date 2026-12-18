<?php

namespace Tests\Feature;

use App\DTO\CreateCategoryDTO;
use App\Models\Category;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class AllCategoriesApiTest extends TestCase
{
//    use RefreshDatabase;
    /**
     * A basic feature test example.
     */
    public function test_example(): void
    {
//        $metaParent = [
//            'name' => 'Mac',
//            'description' => 'Notebooks and desktops with Apple silicon — updated at the September 2026 event with M5 across key models.',
//            'new_text' => 'New'
//        ];
//        $metaChildren = [
//            'name' => 'MacBook Air',
//            'description' => 'Fanless 13" and 15" laptops with M5, Center Stage camera, and all-day battery for work and travel.',
//            'new_text' => 'New'
//        ];
//
//        $parentDto = CreateCategoryDTO::from($metaParent);
//        $parent = Category::factory()->parent($parentDto)->create();
//        $childDto = CreateCategoryDTO::from($metaChildren, $parent->id);
//        $child = Category::factory()->child($childDto, $parent->id)->create();

        $response = $this->get('/api/categories');

        $response->assertStatus(200);

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.0.name', "Mac")
            ->assertJsonPath('data.0.slug', 'mac');
    }
}
