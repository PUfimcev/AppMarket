<?php

namespace App\Observers;

use App\Jobs\RevalidateNextTagJob;
use App\Models\Category;
use App\Models\Image;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;

class CategoryObserver
{
    /**
     * Handle the Category "created" event.
     */
    public function created(Category $category): void
    {
        RevalidateNextTagJob::dispatch('categories');
        RevalidateNextTagJob::dispatch("category:{$category->slug}");
        Cache::forget('api:categories');
    }

    /**
     * Handle the Category "updated" event.
     */
    public function updated(Category $category): void
    {
        RevalidateNextTagJob::dispatch('categories');
        RevalidateNextTagJob::dispatch("category:{$category->slug}");

        if (! $category->wasChanged('icon_url')) {
            return;
        }

        $oldPath = $category->getOriginal('icon_url');

        if (filled($oldPath)) {
            Storage::disk("s3")->delete($oldPath);
        }

        Cache::forget("api:category:{$category->slug}");
        Cache::forget("api:categories");

    }
    public function updating(Category $category): void
    {
    }

    public function deleting(Category $category): void
    {
    }

    /**
     * Handle the Category "deleted" event.
     */
    public function deleted(Category $category): void
    {
        RevalidateNextTagJob::dispatch('categories');
        RevalidateNextTagJob::dispatch("category:{$category->slug}");
        Cache::forget("api:category:{$category->slug}");
        Cache::forget("api:categories");
    }

    /**
     * Handle the Category "restored" event.
     */
    public function restored(Category $category): void
    {
        RevalidateNextTagJob::dispatch('categories');
        RevalidateNextTagJob::dispatch("category:{$category->slug}");
        Cache::forget("api:category:{$category->slug}");
        Cache::forget("api:categories");
    }
    public function restoring(Category $category): void
    {
    }

    /**
     * Handle the Category "force deleted" event.
     */
    public function forceDeleted(Category $category): void
    {
        RevalidateNextTagJob::dispatch('categories');
        RevalidateNextTagJob::dispatch("category:{$category->slug}");
        Cache::forget("api:category:{$category->slug}");
        Cache::forget("api:categories");
    }

    public function forceDeleting(Category $category): void
    {

        if (filled($category->icon_url)) {
            Storage::disk("s3")->delete($category->icon_url);
        }
        $category->images()->lazy()->each(fn(Image $image) => $image->delete());

    }
}
