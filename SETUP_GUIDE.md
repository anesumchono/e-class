# Laravel Backend + React Frontend Setup Guide

## Project Structure
```
project-root/
├── frontend/          # Your current Next.js app (move everything here)
└── backend/           # New Laravel API (create this)
```

## Step 1: Set Up Laravel Backend

### 1.1 Install Laravel (Run in project root)
```bash
composer create-project laravel/laravel backend
cd backend
```

### 1.2 Configure Database
Edit `backend/.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=college_management
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 1.3 Install Laravel Sanctum (for API authentication)
```bash
php artisan install:api
```

### 1.4 Configure CORS
Edit `backend/config/cors.php`:
```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_origins' => ['http://localhost:3000'],
'supports_credentials' => true,
```

## Step 2: Create Database Migrations

Run these commands in the `backend` directory:

```bash
php artisan make:migration create_users_table
php artisan make:migration create_departments_table
php artisan make:migration create_subjects_table
php artisan make:migration create_modules_table
php artisan make:migration create_classes_table
php artisan make:migration create_class_enrollments_table
php artisan make:migration create_notes_table
php artisan make:migration create_assignments_table
php artisan make:migration create_assignment_submissions_table
php artisan make:migration create_tests_table
php artisan make:migration create_test_questions_table
php artisan make:migration create_test_submissions_table
php artisan make:migration create_library_resources_table
```

## Step 3: Create Models and Controllers

```bash
php artisan make:model Department -cr
php artisan make:model Subject -cr
php artisan make:model Module -cr
php artisan make:model ClassModel -cr
php artisan make:model ClassEnrollment -cr
php artisan make:model Note -cr
php artisan make:model Assignment -cr
php artisan make:model AssignmentSubmission -cr
php artisan make:model Test -cr
php artisan make:model TestQuestion -cr
php artisan make:model TestSubmission -cr
php artisan make:model LibraryResource -cr
```

## Step 4: Run Migrations
```bash
php artisan migrate
```

## Step 5: Seed Database (Optional)
```bash
php artisan make:seeder DatabaseSeeder
php artisan db:seed
```

## Step 6: Start Laravel Server
```bash
php artisan serve
# Runs on http://localhost:8000
```

## Step 7: Configure Frontend

### 7.1 Create `.env.local` in frontend directory
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 7.2 Install Axios
```bash
npm install axios
```

## Step 8: Test API Connection

Visit: `http://localhost:8000/api/users`

## Development Workflow

1. **Terminal 1**: Run Laravel backend
   ```bash
   cd backend
   php artisan serve
   ```

2. **Terminal 2**: Run Next.js frontend
   ```bash
   cd frontend
   npm run dev
   ```

## API Endpoints Structure

All endpoints will be prefixed with `/api`:

- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

(Similar structure for all other resources)

## Authentication Flow

1. Login: `POST /api/login`
2. Get user: `GET /api/user` (authenticated)
3. Logout: `POST /api/logout`
