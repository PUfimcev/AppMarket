<?php

namespace App\Providers;

use App\Models\Category;
use App\Models\Image;
use App\Models\User;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Database\Eloquent\Relations\Relation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Relation::enforceMorphMap([
            'category' => Category::class,
            'user' => User::class,
            'image' => Image::class,
        ]);

        Password::defaults(function (): Password {
            return Password::min(8)
                ->letters()
                ->mixedCase()
                ->numbers()
                ->symbols();
//                ->uncompromised();
        });

        VerifyEmail::createUrlUsing(function ($notifiable) {
            $signedApiUrl = URL::temporarySignedRoute(
                'verification.verify',
                now()->addMinutes(config('auth.verification.expire', 60)),
                [
                    'id' => $notifiable->getKey(),
                    'hash' => sha1($notifiable->getEmailForVerification()),
                ]
            );

            $query = parse_url($signedApiUrl, PHP_URL_QUERY);
            $base = rtrim((string) config('app.frontend_url'), '/');

            // Next page /verify-email forwards to Laravel API with the same signed query
            return $base.'/verify-email?'.$query;
        });

        RateLimiter::for('search', function (Request $request) {
            return [
                Limit::perMinute(60)->by($request->ip()),
                Limit::perHour(300)->by($request->ip()),
            ];
        });

//        RateLimiter::for('api', function (Request $request){
//            if($request->user()?->is_admin){
//                return Limit::none();
//            }
//
//            return [
//                Limit::perMinute(60)->by(
//                    $request->user()?->id ?: $request->ip()
//                ),
//                Limit::perHour(100)->by(
//                    $request->user()?->id ?: $request->ip()
//                ),
//            ];
//        });
    }
}
