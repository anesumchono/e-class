# Quick Start Guide

## Prerequisites
- PHP 8.1 or higher
- Composer
- MySQL or PostgreSQL
- Node.js 18+ and npm/pnpm

## Step-by-Step Setup

### 1. Create Laravel Backend

```bash
# In your project root
composer create-project laravel/laravel backend
cd backend
```

### 2. Copy Migration Files

Copy all files from `backend-files/migrations/` to `backend/database/migrations/`

### 3. Copy Controller Files

Copy all files from `backend-files/controllers/` to `backend/app/Http/Controllers/`

### 4. Copy Model Files

Copy `backend-files/models/User.php` to `backend/app/Models/User.php`

### 5. Copy Routes

Replace `backend/routes/api.php` with `backend-files/routes/api.php`

### 6. Copy Seeder

Replace `backend/database/seeders/DatabaseSeeder.php` with `backend-files/DatabaseSeeder.php`

### 7. Configure Database

Edit `backend/.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=college_management
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 8. Install Laravel Sanctum

```bash
php artisan install:api
```

### 9. Configure CORS

Edit `backend/config/cors.php`:
```php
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
```

### 10. Run Migrations and Seed

```bash
php artisan migrate
php artisan db:seed
```

### 11. Start Laravel Server

```bash
php artisan serve
# Server runs on http://localhost:8000
```

### 12. Install Frontend Dependencies

```bash
# In project root
npm install axios
# or
pnpm add axios
```

### 13. Start Frontend

```bash
npm run dev
# or
pnpm dev
# Runs on http://localhost:3000
```

## Test the API

### Login Test
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"ec_number":"STU001","password":"password123"}'
```

### Get Users (with token)
```bash
curl http://localhost:8000/api/users \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Default Login Credentials

- **HOD**: HOD001 / password123
- **Lecturer**: LEC001 / password123
- **Student**: STU001 / password123
- **Librarian**: LIB001 / password123

## Next Steps

1. Update your React components to use the API service (`lib/api.ts`)
2. Replace mock data imports with API calls
3. Implement authentication flow
4. Add error handling and loading states
5. Create remaining Laravel models and controllers

## Troubleshooting

### CORS Issues
Make sure `backend/config/cors.php` has correct settings and restart Laravel server.

### Database Connection
Verify MySQL is running and credentials in `.env` are correct.

### Token Issues
Clear browser localStorage and login again.

### Port Conflicts
Change ports in `.env` files if 3000 or 8000 are in use.
