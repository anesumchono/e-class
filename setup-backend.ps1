# Laravel Backend Setup Script
# Run this after installing Composer and PHP

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Laravel Backend Setup Script" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Check if Composer is installed
Write-Host "Checking for Composer..." -ForegroundColor Yellow
try {
    $composerVersion = composer --version 2>&1
    Write-Host "✓ Composer found: $composerVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Composer not found!" -ForegroundColor Red
    Write-Host "Please install Composer first. See INSTALL_COMPOSER.md" -ForegroundColor Red
    Write-Host "Download from: https://getcomposer.org/Composer-Setup.exe" -ForegroundColor Yellow
    exit 1
}

# Check if PHP is installed
Write-Host "Checking for PHP..." -ForegroundColor Yellow
try {
    $phpVersion = php --version 2>&1
    Write-Host "✓ PHP found: $($phpVersion[0])" -ForegroundColor Green
} catch {
    Write-Host "✗ PHP not found!" -ForegroundColor Red
    Write-Host "Please install PHP first. See INSTALL_COMPOSER.md" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Prerequisites met! Starting Laravel setup..." -ForegroundColor Green
Write-Host ""

# Create Laravel project
if (Test-Path "backend") {
    Write-Host "Backend directory already exists!" -ForegroundColor Yellow
    $response = Read-Host "Do you want to delete it and start fresh? (y/n)"
    if ($response -eq "y") {
        Write-Host "Removing existing backend directory..." -ForegroundColor Yellow
        Remove-Item -Recurse -Force backend
    } else {
        Write-Host "Skipping Laravel project creation..." -ForegroundColor Yellow
        $skipCreate = $true
    }
}

if (-not $skipCreate) {
    Write-Host "Creating Laravel project (this may take a few minutes)..." -ForegroundColor Yellow
    composer create-project laravel/laravel backend
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "✗ Failed to create Laravel project!" -ForegroundColor Red
        exit 1
    }
    Write-Host "✓ Laravel project created!" -ForegroundColor Green
}

Write-Host ""
Write-Host "Copying backend files..." -ForegroundColor Yellow

# Copy migrations
Write-Host "  - Copying migrations..." -ForegroundColor Cyan
Copy-Item -Path "backend-files/migrations/*" -Destination "backend/database/migrations/" -Force

# Copy controllers
Write-Host "  - Copying controllers..." -ForegroundColor Cyan
Copy-Item -Path "backend-files/controllers/*" -Destination "backend/app/Http/Controllers/" -Force

# Copy models
Write-Host "  - Copying models..." -ForegroundColor Cyan
Copy-Item -Path "backend-files/models/*" -Destination "backend/app/Models/" -Force

# Copy routes
Write-Host "  - Copying routes..." -ForegroundColor Cyan
Copy-Item -Path "backend-files/routes/api.php" -Destination "backend/routes/api.php" -Force

# Copy seeder
Write-Host "  - Copying seeder..." -ForegroundColor Cyan
Copy-Item -Path "backend-files/DatabaseSeeder.php" -Destination "backend/database/seeders/DatabaseSeeder.php" -Force

Write-Host "✓ Files copied successfully!" -ForegroundColor Green
Write-Host ""

# Install Sanctum
Write-Host "Installing Laravel Sanctum..." -ForegroundColor Yellow
Set-Location backend
php artisan install:api --quiet
Write-Host "✓ Sanctum installed!" -ForegroundColor Green
Write-Host ""

# Configure CORS
Write-Host "Configuring CORS..." -ForegroundColor Yellow
$corsConfig = @"
<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:3000'],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
];
"@
Set-Content -Path "config/cors.php" -Value $corsConfig
Write-Host "✓ CORS configured!" -ForegroundColor Green
Write-Host ""

# Setup .env
Write-Host "Configuring environment..." -ForegroundColor Yellow
$envContent = Get-Content ".env"
$envContent = $envContent -replace "DB_DATABASE=.*", "DB_DATABASE=college_management"
$envContent = $envContent -replace "DB_USERNAME=.*", "DB_USERNAME=root"
$envContent = $envContent -replace "DB_PASSWORD=.*", "DB_PASSWORD="
Set-Content -Path ".env" -Value $envContent
Write-Host "✓ Environment configured!" -ForegroundColor Green
Write-Host ""

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Create MySQL database: college_management" -ForegroundColor White
Write-Host "2. Run migrations: php artisan migrate" -ForegroundColor White
Write-Host "3. Seed database: php artisan db:seed" -ForegroundColor White
Write-Host "4. Start server: php artisan serve" -ForegroundColor White
Write-Host ""
Write-Host "Or run all at once:" -ForegroundColor Yellow
Write-Host "  php artisan migrate --seed && php artisan serve" -ForegroundColor Cyan
Write-Host ""

Set-Location ..
