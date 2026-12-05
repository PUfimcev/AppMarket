<?php

namespace App\Http\Services;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class NextRevalidateClient
{
    public function revalidateTag(string $tag): void
    {
        $secret = config('services.next_revalidate.key');
        $baseUrl = rtrim((string) config('services.next_revalidate.path'), '/');
        $httpTimeout = (int) config('services.next_revalidate.timeout', 5);

        if ($secret === null || $secret === '' || $baseUrl === '') {
            throw new RuntimeException('Next revalidate is not configured (NEXT_REVALIDATE_API_KEY / NEXT_API_PATH).');
        }

        $timestampMs = (string) (int) round(microtime(true) * 1000);

        try {
            $response = Http::timeout($httpTimeout)
                ->retry(2, 200, function ($exception) {
                    return $exception instanceof ConnectionException;
                })
                ->withHeaders([
                    'x-revalidate-signature' => hash_hmac('sha256', $tag, $secret),
                    'x-revalidate-timestamp' => $timestampMs,
                ])
                ->get("{$baseUrl}/revalidate", [
                    'tag' => $tag,
                ]);
        } catch (ConnectionException $e) {
            throw $e;
        }

        if ($response->status() === 401) {
            throw new RuntimeException("Next revalidate rejected request for tag [{$tag}] (check secret/signature).");
        }

        if ($response->failed()) {
            throw new RuntimeException(
                "Next revalidate failed for tag [{$tag}]: HTTP {$response->status()}",
            );
        }
    }
}