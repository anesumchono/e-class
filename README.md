# College Management System

A full-stack college management system with React/Next.js frontend and Laravel backend.

## 🏗️ Architecture

- **Frontend**: Next.js 16 + React 19 + TypeScript + Tailwind CSS
- **Backend**: Laravel 11 + MySQL + Sanctum Authentication
- **Communication**: RESTful API with Axios

## 📁 Project Structure

```
project-root/
├── frontend/              # Next.js React application (current directory)
│   ├── app/              # Next.js app router pages
│   ├── components/       # React components
│   ├── lib/              # Utilities, types, API client
│   └── public/           # Static assets
│
├── backend/              # Laravel API (to be created)
│   ├── app/              # Laravel application code
│   ├── database/         # Migrations, seeders
│   ├── routes/           # API routes
│   └── config/           # Configuration files
│
└── backend-files/        # Ready-to-use Laravel files
    ├── migrations/       # Database migrations
    ├── controllers/      # API controllers
    ├── models/           # Eloquent models
    └── routes/           # API routes
```

## 🚀 Quick Start

### Prerequisites

- PHP 8.1+
- Composer
- MySQL 8.0+
- Node.js 18+
- npm or pnpm

### 1. Set Up Laravel Backend

```bash
# Create Laravel project
composer create-project laravel/laravel backend
cd backend

# Install Sanctum for API authentication
php artisan install:api

# Copy migration files from backend-files/migrations/ to backend/database/migrations/
# Copy controller files from backend-files/controllers/ to backend/app/Http/Controllers/
# Copy model files from backend-files/models/ to backend/app/Models/
# Replace backend/routes/api.php with backend-files/routes/api.php
# Replace backend/database/seeders/DatabaseSeeder.php with backend-files/DatabaseSeeder.php
```

### 2. Configure Database

Edit `backend/.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=college_management
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 3. Configure CORS

Edit `backend/config/cors.php`:

```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_origins' => ['http://localhost:3000'],
'supports_credentials' => true,
```

### 4. Run Migrations and Seed Database

```bash
php artisan migrate
php artisan db:seed
```

### 5. Start Laravel Server

```bash
php artisan serve
# Runs on http://localhost:8000
```

### 6. Set Up Frontend

```bash
# Install dependencies
npm install
# or
pnpm install

# Start development server
npm run dev
# or
pnpm dev
# Runs on http://localhost:3000
```

## 🔑 Default Login Credentials

After seeding the database, use these credentials:

- **HOD**: `HOD001` / `password123`
- **Lecturer**: `LEC001` / `password123`
- **Student**: `STU001` / `password123`
- **Librarian**: `LIB001` / `password123`

## 📚 Features

### User Roles

1. **HOD (Head of Department)**
   - Manage lecturers
   - Manage subjects and modules
   - View department statistics

2. **Lecturer**
   - Create and manage classes
   - Create assignments and tests
   - Grade submissions
   - Upload notes

3. **Student**
   - View enrolled classes
   - Submit assignments
   - Take tests
   - Access notes and resources

4. **Librarian**
   - Manage library resources
   - Categorize materials
   - Track availability

## 🔌 API Endpoints

All endpoints are prefixed with `/api` and require authentication (except login/register).

### Authentication
- `POST /api/login` - Login
- `POST /api/register` - Register
- `GET /api/user` - Get authenticated user
- `POST /api/logout` - Logout

### Users
- `GET /api/users` - List all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Departments
- `GET /api/departments` - List departments
- `GET /api/departments/{id}/subjects` - Get department subjects

### Classes
- `GET /api/classes` - List all classes
- `GET /api/lecturers/{id}/classes` - Get lecturer's classes
- `GET /api/students/{id}/classes` - Get student's classes
- `POST /api/classes` - Create class

### Assignments
- `GET /api/classes/{id}/assignments` - Get class assignments
- `POST /api/assignments` - Create assignment
- `POST /api/submissions` - Submit assignment
- `PUT /api/submissions/{id}/grade` - Grade submission

### Tests
- `GET /api/classes/{id}/tests` - Get class tests
- `POST /api/tests` - Create test
- `POST /api/test-submissions` - Submit test

### Library
- `GET /api/library-resources` - List resources
- `GET /api/library-resources/search?q={query}` - Search resources
- `POST /api/library-resources` - Add resource

## 🛠️ Development

### Frontend Development

The frontend uses:
- **Next.js App Router** for routing
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Axios** for API calls
- **React Hook Form** for forms
- **Zod** for validation

### API Client Usage

```typescript
import { usersAPI, classesAPI } from '@/lib/api'

// Fetch users
const response = await usersAPI.getAll()
const users = response.data

// Create class
await classesAPI.create({
  name: 'Python 101',
  code: 'PY101',
  module_id: '1',
  lecturer_id: '2',
})
```

### Backend Development

Laravel follows MVC pattern:
- **Models**: Eloquent ORM for database
- **Controllers**: Handle API requests
- **Routes**: Define API endpoints
- **Migrations**: Database schema
- **Seeders**: Sample data

## 📝 Environment Variables

### Frontend (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### Backend (`.env`)
```env
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=college_management
DB_USERNAME=root
DB_PASSWORD=your_password
```

## 🐛 Troubleshooting

### CORS Errors
- Verify `backend/config/cors.php` settings
- Restart Laravel server after changes
- Check browser console for specific errors

### Database Connection
- Ensure MySQL is running
- Verify credentials in `backend/.env`
- Run `php artisan config:clear`

### Authentication Issues
- Clear browser localStorage
- Check token in API requests
- Verify Sanctum is installed: `php artisan route:list`

### Port Conflicts
- Frontend: Change port in `package.json` dev script
- Backend: Use `php artisan serve --port=8001`

## 📖 Additional Resources

- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Detailed setup instructions
- [QUICK_START.md](./QUICK_START.md) - Quick start guide
- [EXAMPLE_API_USAGE.tsx](./EXAMPLE_API_USAGE.tsx) - API usage examples

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📄 License

MIT License
# E-classroom
