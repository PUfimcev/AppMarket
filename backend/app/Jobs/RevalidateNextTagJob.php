<?php

namespace App\Jobs;

use App\Http\Services\NextRevalidateClient;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class RevalidateNextTagJob implements ShouldQueue
{
    use Queueable, InteractsWithQueue, SerializesModels;

    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [5, 30, 60];

    /**
     * Create a new job instance.
     */
    public function __construct(public string $tag)
    { }

    /**
     * Execute the job.
     */
    public function handle(NextRevalidateClient $client): void
    {
        $client->revalidateTag($this->tag);
    }
}
