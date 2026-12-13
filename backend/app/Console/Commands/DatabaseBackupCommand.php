<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Process;
#[Signature('db:backup')]
#[Description('Dump PostgreSQL appmarket to storage/app/backups')]
class DatabaseBackupCommand extends Command
{
    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $config = config('database.connections.pgsql');

        $dir = storage_path('app/backups');
        File::ensureDirectoryExists($dir);

        $file = $dir.'/appmarket_'.now()->format('Y-m-d_His').'.sql';

        $result = Process::timeout(300)
            ->env([
                'PGPASSWORD' => $config['password'],
            ])
            ->run([
                'pg_dump',
                '-h', $config['host'],      // postgres в Docker
                '-p', (string) $config['port'],
                '-U', $config['username'], // appmarket_user
                '-d', $config['database'], // appmarket
                '--no-owner',
                '--clean',
                '--if-exists',
            ]);

        if ($result->failed()) {
            $this->error($result->errorOutput());

            return self::FAILURE;
        }

        File::put($file, $result->output());

        $cutoff = now()->subDays(7)->getTimestamp();

        foreach (File::files($dir) as $backupFile) {
            if ($backupFile->getMTime() < $cutoff) {
                File::delete($backupFile->getPathname());
            }
        }

        $this->info('Backup: '.$file);

        return self::SUCCESS;
    }
}
