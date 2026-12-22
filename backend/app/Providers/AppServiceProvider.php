<?php

namespace App\Providers;

use App\Models\Category;
use App\Models\Image;
use App\Models\User;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Database\Eloquent\Relations\Relation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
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
