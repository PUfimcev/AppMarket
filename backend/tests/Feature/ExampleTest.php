<?php

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    /**
     * A basic test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
//        dump([
//            'enviroment' => app()->environment(),
//            'env' => env('DB_DATABASE'),
//            'config' => config('database.connections.pgsql.database'),
//            'actual database' => DB::selectOne('SELECT current_database() AS name')->name,
//        'getenv-app' => getenv('APP_ENV'),
//            'getenv-db' => getenv('DB_DATABASE'),
//            'server' => $_SERVER['APP_ENV'] ?? null,
//            'server-db' => $_SERVER['DB_DATABASE'] ?? null,
//            'env_app' => env('APP_ENV'),
//            'env_db' => env('DB_DATABASE'),
//        ]);
        $response = $this->get('/');

        $response->assertStatus(200);
    }
}
