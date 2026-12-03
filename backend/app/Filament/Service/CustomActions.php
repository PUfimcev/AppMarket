<?php

namespace App\Filament\Service;

use Filament\Actions\Action;

trait CustomActions
{
    public static function backAction(?string $url): Action
    {
        return Action::make('back')
            ->label('Back')
            ->icon('heroicon-o-arrow-left')
            ->color('gray')
            ->url($url);
    }
}
