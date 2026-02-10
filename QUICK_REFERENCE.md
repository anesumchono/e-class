# 🚀 Quick Reference Card

## 📥 Installation Links

| Tool | Download Link | Size |
|------|--------------|------|
| **Laragon Full** (Recommended) | https://laragon.org/download/ | ~200MB |
| **Composer** | https://getcomposer.org/Composer-Setup.exe | ~2MB |
| **PHP 8.2+** | https://windows.php.net/download/ | ~30MB |
| **XAMPP** | https://www.apachefriends.org/ | ~150MB |

## ⚡ Quick Commands

### Create Laravel Backend
```bash
composer create-project laravel/laravel backend
cd backend
php artisan install:api
```

### Setup Database
```bash
# Edit .env file first, then:
php artisan migrate
php artisan db:seed
```

### Start Servers
```bash
# Terminal 1 - Backend
php artisan serve

# Terminal 2 - Frontend
npm run dev
```

## 🔑 Test Credentials

| Role | Username | Password |
|------|----------|----------|
| HOD | `HOD001` | `password123` |
| Lecturer | `LEC001` | `password123` |
| Student | `STU001` | `password123` |
| Librarian | `LIB001` | `password123` |

## 🌐 URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:8000 |
| API | http://localhost:8000/api |
| Test API | http://localhost:8000/api/users |

## 📁 File Locations

### Copy These Files:
```
backend-files/migrations/     → backend/database/migrations/
backend-files/controllers/    → backend/app/Http/Controllers/
backend-files/models/         → backend/app/Models/
backend-files/routes/api.php  → backend/routes/api.php
backend-files/DatabaseSeeder.php → backend/database/seeders/DatabaseSeeder.php
```

## 🔧 Database Configuration

Edit `backend/.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=college_management
DB_USERNAME=root
DB_PASSWORD=
```

## 🐛 Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| "composer not found" | Restart terminal after installation |
| "php not found" | Install PHP or use Laragon |
| "Database connection failed" | Create database first |
| "CORS error" | Check backend/config/cors.php |
| "Port in use" | Use `--port=8001` flag |

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| **START_HERE.md** | Begin here |
| **NEXT_STEPS.md** | What to do next |
| **EASIEST_SETUP.md** | Laragon guide |
| **PROJECT_STATUS.md** | Current status |
| **EXAMPLE_API_USAGE.tsx** | Code examples |

## 🎯 Setup Checklist

- [ ] Install Laragon or PHP/Composer
- [ ] Create Laravel project
- [ ] Copy backend files
- [ ] Configure .env
- [ ] Create database
- [ ] Run migrations
- [ ] Seed database
- [ ] Start backend server
- [ ] Start frontend server
- [ ] Test login

## 💻 Useful Commands

### Laravel
```bash
php artisan migrate          # Run migrations
php artisan migrate:fresh    # Reset database
php artisan db:seed          # Seed data
php artisan serve            # Start server
php artisan route:list       # List routes
php artisan config:clear     # Clear config cache
php artisan make:controller  # Create controller
php artisan make:model       # Create model
```

### Frontend
```bash
npm run dev                  # Start dev server
npm run build                # Build for production
npm run start                # Start production server
npm install                  # Install dependencies
```

## 🔌 API Client Usage

```typescript
import { usersAPI, classesAPI } from '@/lib/api'

// Get all users
const response = await usersAPI.getAll()
const users = response.data

// Create class
await classesAPI.create({
  name: 'Python 101',
  code: 'PY101',
  module_id: '1',
  lecturer_id: '2',
})

// Login
const { data } = await authAPI.login('STU001', 'password123')
localStorage.setItem('auth_token', data.token)
```

## 🎨 Project Structure

```
project-root/
├── app/              # Next.js pages
├── components/       # React components
├── lib/              # API client, types
├── backend-files/    # Laravel files
├── backend/          # Laravel project (create this)
└── docs/             # Documentation
```

## 🚦 Status Indicators

✅ = Complete
❌ = Not started
⏳ = In progress
🔧 = Needs configuration

## 📞 Quick Help

**Can't create Laravel project?**
→ Install Composer first

**Database errors?**
→ Check MySQL is running

**CORS errors?**
→ Restart Laravel server

**Frontend can't reach API?**
→ Check both servers are running

---

**Need detailed help?** → Read START_HERE.md
**Ready to start?** → Read NEXT_STEPS.md
**Want easiest path?** → Read EASIEST_SETUP.md
