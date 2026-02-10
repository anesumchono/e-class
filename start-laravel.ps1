Set-Location "C:\laragon\www\backend"
$env:Path = "C:\laragon\bin\php\php-8.3.30-Win32-vs16-x64;" + $env:Path
php artisan serve
