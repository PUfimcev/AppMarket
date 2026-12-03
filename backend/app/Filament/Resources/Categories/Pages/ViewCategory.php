<?php

namespace App\Filament\Resources\Categories\Pages;

use App\Filament\Resources\Categories\CategoryResource;
use App\Filament\Service\CustomActions;
use Filament\Actions\EditAction;
use Filament\Resources\Pages\ViewRecord;
use Livewire\Attributes\Locked;

class ViewCategory extends ViewRecord
{
    use CustomActions;

    protected static string $resource = CategoryResource::class;

    #[Locked]
    public ?string $previousUrl = null;

    public function mount(int | string $record): void
    {
        $this->previousUrl = url()->previous();
        parent::mount($record);
    }

    protected function getHeaderActions(): array
    {
        return [
            static::backAction($this->previousUrl ?? CategoryResource::getUrl('index')),
            EditAction::make(),
        ];
    }
}
