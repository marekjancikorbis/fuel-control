<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

// Firebase Hosting only serves static files, so the Blade app is rendered to dist/ at build time.
class ExportStatic extends Command
{
    protected $signature = 'app:export';

    protected $description = 'Render the app into dist/ for Firebase Hosting (run npm run build first)';

    public function handle(): int
    {
        $dist = base_path('dist');
        File::deleteDirectory($dist);
        File::copyDirectory(public_path(), $dist);
        File::delete([$dist.'/index.php', $dist.'/.htaccess', $dist.'/hot']);

        // Vite writes absolute APP_URL links; make them root-relative so any host works.
        $html = str_replace(rtrim(url('/'), '/').'/', '/', view('app')->render());
        File::put($dist.'/index.html', $html);

        $this->info('Exported to dist/');

        return self::SUCCESS;
    }
}
