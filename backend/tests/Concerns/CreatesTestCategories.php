<?php

namespace Tests\Concerns;

use App\DTO\CreateCategoryDTO;
use App\Models\Category;

trait CreatesTestCategories
{
    /**
     * @return array{parent: Category, child: Category}
     */
    protected function createMacCategoryTree(): array
    {
        $parentDto = CreateCategoryDTO::from([
            'name' => 'Mac',
            'description' => 'Notebooks and desktops with Apple silicon.',
            'new_text' => 'New',
        ]);
        $parent = Category::factory()->parent($parentDto)->create();

        $childDto = CreateCategoryDTO::from([
            'name' => 'MacBook Air',
            'description' => 'Fanless 13" and 15" laptops.',
            'new_text' => 'New',
        ], $parent->id);
        $child = Category::factory()->child($childDto, $parent->id)->create();

        return ['parent' => $parent, 'child' => $child];
    }
}