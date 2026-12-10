<?php

namespace App\Http\Services;

use Illuminate\Container\Attributes\Config;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use RuntimeException;

readonly class NextRevalidateClient
{

    public function __construct(
        #[Config('services.next_revalidate.key')]
        private ?string $secret,
        #[Config('services.next_revalidate.path')]
        private ?string $basePath,
        #[Config('services.next_revalidate.timeout', 5)]
        private int     $httpTimeout,
    ) {}
    public function revalidateTag(string $tag): void
    {
        $baseUrl = rtrim($this->basePath, '/');

        if ($this->secret === null || $this->secret === '' || $baseUrl === '') {
            throw new RuntimeException('Next revalidate is not configured (NEXT_REVALIDATE_API_KEY / NEXT_API_PATH).');
        }

        $timestampMs = (string) (int) round(microtime(true) * 1000);

        try {
            $response = Http::timeout($this->httpTimeout)
                ->retry(2, 200, function ($exception) {
                    return $exception instanceof ConnectionException;
                })
                ->withHeaders([
                    'x-revalidate-signature' => hash_hmac('sha256', $tag, $this->secret),
                    'x-revalidate-timestamp' => $timestampMs,
                ])
                ->get("$baseUrl/revalidate", [
                    'tag' => $tag,
                ]);
        } catch (ConnectionException $e) {
            throw new RuntimeException(
                "Next revalidate connection failed for tag [$tag]: {$e->getMessage()}",
                0,
                $e,
            );
        }

        if ($response->status() === 401) {
            throw new RuntimeException("Next revalidate rejected request for tag [$tag] (check secret/signature).");
        }

        if ($response->failed()) {
            throw new RuntimeException(
                "Next revalidate failed for tag [$tag]: HTTP {$response->status()}",
            );
        }
    }
}
