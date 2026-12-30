<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Http\Middleware\ValidateCsrfToken;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    private const VALID_PASSWORD = 'Password1!';

    /**
     * Sanctum stateful API routes expect session middleware (login/logout regenerate session).
     */
    private function statefulJson(): self
    {
        return $this->withHeader('Origin', 'http://localhost')
            ->withHeader('Referer', 'http://localhost');
    }

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutMiddleware(ValidateCsrfToken::class);
    }

    public function test_register_creates_user_and_logs_in(): void
    {
        Notification::fake();

        $response = $this->postJson('/api/auth/register', [
            'email' => 'new-user@example.com',
            'password' => self::VALID_PASSWORD,
            'password_confirmation' => self::VALID_PASSWORD,
        ]);

        $response->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.email', 'new-user@example.com')
            ->assertJsonPath('data.email_verified', false);

        $this->assertDatabaseHas('users', ['email' => 'new-user@example.com']);
        $this->assertAuthenticated();
    }

    public function test_register_validation_errors_for_duplicate_email(): void
    {
        User::factory()->create(['email' => 'taken@example.com']);

        $response = $this->postJson('/api/auth/register', [
            'email' => 'taken@example.com',
            'password' => self::VALID_PASSWORD,
            'password_confirmation' => self::VALID_PASSWORD,
        ]);

        $response->assertUnprocessable()
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'Validation failed');
    }

    public function test_login_with_valid_credentials(): void
    {
        $user = User::factory()->create([
            'email' => 'login@example.com',
            'password' => self::VALID_PASSWORD,
        ]);

        $response = $this->statefulJson()->postJson('/api/auth/login', [
            'email' => $user->email,
            'password' => self::VALID_PASSWORD,
        ]);

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.email', 'login@example.com');

        $this->assertAuthenticatedAs($user);
    }

    public function test_login_with_invalid_credentials(): void
    {
        User::factory()->create(['email' => 'login@example.com']);

        $response = $this->postJson('/api/auth/login', [
            'email' => 'login@example.com',
            'password' => 'wrong-password',
        ]);

        $response->assertUnauthorized()
            ->assertJsonPath('success', false)
            ->assertJsonPath(
                'message',
                'Invalid email or password. If you have not registered yet, create an account first.',
            );

        $this->assertGuest();
    }

    public function test_authenticated_user_endpoint(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->getJson('/api/auth/user')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.id', $user->id)
            ->assertJsonPath('data.email', $user->email);
    }

    public function test_user_endpoint_requires_authentication(): void
    {
        $this->getJson('/api/auth/user')
            ->assertUnauthorized();
    }

    public function test_logout(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->statefulJson()
            ->postJson('/api/auth/logout')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Logged out successfully');
    }
}