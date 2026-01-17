# Takreeb Backend Server

Backend API untuk aplikasi Takreeb - Arabic Learning App.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Prisma
- **Language**: TypeScript
- **Auth**: JWT (JSON Web Token)
- **Validation**: express-validator

## 📁 Struktur Folder

```
backend-server/
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── seed.ts                # Seeder script
│   └── migrations/            # Auto-generated migrations
│
├── src/
│   ├── config/
│   │   ├── database.ts        # Prisma client instance
│   │   ├── env.ts             # Environment variables
│   │   └── cors.ts            # CORS configuration
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.ts     # JWT verification
│   │   ├── admin.middleware.ts    # Admin role check
│   │   ├── error.middleware.ts    # Global error handler
│   │   └── validate.middleware.ts # Request validation
│   │
│   ├── routes/
│   │   ├── index.ts               # Route aggregator
│   │   ├── auth.routes.ts         # /api/auth/*
│   │   ├── learning.routes.ts     # /api/learning/*
│   │   └── admin/
│   │       ├── material.routes.ts # /api/admin/materials/*
│   │       ├── user.routes.ts     # /api/admin/users/*
│   │       └── dashboard.routes.ts # /api/admin/stats
│   │
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── learning.controller.ts
│   │   └── admin/
│   │       ├── material.controller.ts
│   │       ├── user.controller.ts
│   │       └── stats.controller.ts
│   │
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── learning.service.ts
│   │   └── admin/
│   │       ├── material.service.ts
│   │       ├── user.service.ts
│   │       └── stats.service.ts
│   │
│   ├── types/
│   │   ├── auth.dto.ts        # Auth request/response DTOs
│   │   ├── material.dto.ts    # Material DTOs
│   │   ├── user.dto.ts        # User DTOs
│   │   └── admin.dto.ts       # Admin stats DTOs
│   │
│   ├── utils/
│   │   ├── jwt.ts             # JWT helper functions
│   │   ├── password.ts        # Bcrypt helper
│   │   └── response.ts        # Standardized API response
│   │
│   └── app.ts                 # Express app setup
│
├── .env                       # Environment variables
├── .env.example               # Environment template
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Quick Start

### 1. Prerequisites

- Node.js 18+ 
- MySQL 8.0+
- npm atau yarn

### 2. Setup Database

Buat database MySQL:

```sql
CREATE DATABASE takreeb_db;
```

### 3. Konfigurasi Environment

Edit file `.env`:

```env
# Database - sesuaikan dengan konfigurasi MySQL Anda
DATABASE_URL="mysql://root:PASSWORD_ANDA@localhost:3306/takreeb_db"

# JWT Secret
JWT_SECRET="takreeb-jwt-secret-key-2024"
JWT_EXPIRES_IN="7d"

# Server
PORT=3000
NODE_ENV=development
```

### 4. Install Dependencies

```bash
cd backend-server
npm install
```

### 5. Generate Prisma Client & Migrate

```bash
# Generate Prisma client
npm run prisma:generate

# Jalankan migration
npm run prisma:migrate
```

### 6. Seed Database

```bash
npm run seed
```

### 7. Jalankan Server

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

## 📡 API Endpoints

### Health Check
```
GET /api/health
```

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/register` | Register user baru |
| GET | `/api/auth/me` | Get current user (auth required) |

### Admin - Materials (Auth + Admin Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/materials` | List semua materi |
| GET | `/api/admin/materials/:id` | Detail materi |
| POST | `/api/admin/materials` | Buat materi baru |
| PUT | `/api/admin/materials/:id` | Update materi |
| DELETE | `/api/admin/materials/:id` | Hapus materi |

### Admin - Users (Auth + Admin Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/users` | List semua user |
| GET | `/api/admin/users/:id` | Detail user |
| POST | `/api/admin/users` | Buat user baru |
| PUT | `/api/admin/users/:id` | Update user |
| DELETE | `/api/admin/users/:id` | Hapus user |

### Admin - Dashboard (Auth + Admin Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/activities` | Recent activities |

### Learning (Auth Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/learning/materials` | List materi untuk user |
| GET | `/api/learning/materials/:id` | Detail materi |

## 📝 Contoh Request & Response

### Login

**Request:**
```json
POST /api/auth/login
{
  "email": "ahmad@takreeb.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "1",
      "name": "Ahmad Fauzi",
      "email": "ahmad@takreeb.com",
      "role": "Admin",
      "avatarUrl": null,
      "xpTotal": 4500,
      "level": 12,
      "streakDays": 14,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### Get Materials

**Request:**
```
GET /api/admin/materials?search=nahwu&category=Nahwu
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Materials retrieved",
  "data": {
    "materials": [
      {
        "id": "1",
        "title": "Al-Ajrumiyyah Chapter 1",
        "category": "Nahwu",
        "arabicContent": "الكَلَامُ هُوَ اللَّفْظُ...",
        "translation": "Kalam adalah lafaz...",
        "example": "ذَهَبَ زَيْدٌ إِلَى المَدْرَسَةِ",
        "date": "12 Okt 2023",
        "createdAt": "2023-10-12T00:00:00.000Z",
        "updatedAt": "2023-10-12T00:00:00.000Z"
      }
    ],
    "total": 1
  }
}
```

### Create Material

**Request:**
```json
POST /api/admin/materials
Authorization: Bearer <token>

{
  "title": "New Grammar Lesson",
  "category": "Nahwu",
  "arabicContent": "الفِعْلُ...",
  "translation": "Fi'il adalah...",
  "example": "كَتَبَ الطَّالِبُ"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Material created successfully",
  "data": {
    "id": "6",
    "title": "New Grammar Lesson",
    "category": "Nahwu",
    "arabicContent": "الفِعْلُ...",
    "translation": "Fi'il adalah...",
    "example": "كَتَبَ الطَّالِبُ",
    "date": "16 Jan 2024",
    "createdAt": "2024-01-16T00:00:00.000Z",
    "updatedAt": "2024-01-16T00:00:00.000Z"
  }
}
```

### Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "title": "Judul materi wajib diisi",
    "category": "Kategori harus Nahwu, Shorof, Vocabulary, atau Quranic"
  }
}
```

## 🔐 Authentication

Gunakan header `Authorization` dengan format:
```
Authorization: Bearer <your_jwt_token>
```

## 👤 Default Admin Account

Setelah menjalankan seeder, gunakan akun berikut untuk login:

```
Email: ahmad@takreeb.com
Password: password123
Role: Admin
```

## 🧪 Testing dengan cURL

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ahmad@takreeb.com","password":"password123"}'
```

### Get Materials (dengan token)
```bash
curl http://localhost:3000/api/admin/materials \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 📦 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build production |
| `npm start` | Start production server |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Run database migration |
| `npm run prisma:studio` | Open Prisma Studio |
| `npm run seed` | Seed database |

## 🔄 Phase 1 Features (Current)

- ✅ Auth (Login/Register)
- ✅ CRUD Materials (Admin)
- ✅ CRUD Users (Admin)
- ✅ Admin Dashboard Stats
- ✅ User-facing Materials List

## 📋 Next Phases

### Phase 2
- [ ] Learning Progress Tracking
- [ ] Quest System
- [ ] Vocabulary Module

### Phase 3
- [ ] Community Posts
- [ ] Badges & Gamification
