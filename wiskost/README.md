# WISKOST - Boarding House Management System

A production-ready property boarding house website with Next.js frontend and Golang backend, optimized for WhatsApp conversion.

## 🌐 Live Demo

**Frontend**: https://a3ihmvvfc5o6e.ok.kimi.link

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [WhatsApp Integration](#whatsapp-integration)

## ✨ Features

### Public Landing Page
- ✅ Hero Section with animated statistics
- ✅ Room Types Showcase (Standard, Executive, Large)
- ✅ Image Gallery with carousel
- ✅ Facilities Section with tabs
- ✅ Location with Google Maps
- ✅ FAQ Accordion
- ✅ Testimonials
- ✅ Contact Form
- ✅ Sticky WhatsApp Floating Button

### Admin Panel
- ✅ JWT Authentication
- ✅ Room Management (CRUD)
- ✅ Image Upload
- ✅ Testimonial Management
- ✅ FAQ Management

### SEO
- ✅ Meta tags
- ✅ OpenGraph preview
- ✅ Structured data (LocalBusiness schema)

## 🛠 Tech Stack

### Frontend
- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion animations
- Responsive mobile-first UI

### Backend
- Golang (Gin Framework)
- PostgreSQL database
- Clean Architecture (handler → service → repository → model)
- JWT authentication
- bcrypt password hashing

## 📁 Project Structure

```
wiskost/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── sections/  # Page sections
│   │   ├── config.ts  # All content configuration
│   │   └── ...
│   └── dist/          # Build output
│
├── backend/           # Golang backend
│   ├── cmd/
│   │   └── main.go    # Entry point
│   ├── internal/
│   │   ├── config/    # App configuration
│   │   ├── handler/   # HTTP handlers
│   │   ├── middleware/# Auth, CORS
│   │   ├── model/     # Data models
│   │   ├── repository/# Database access
│   │   └── service/   # Business logic
│   ├── migrations/    # SQL migrations
│   └── go.mod
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Go 1.21+
- PostgreSQL 14+

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

### Backend Setup

1. Copy environment file:
```bash
cd backend
cp .env.example .env
```

2. Update `.env` with your database credentials

3. Run migrations:
```bash
psql $DATABASE_URL -f migrations/001_init_schema.sql
```

4. Install dependencies and run:
```bash
go mod download
go run cmd/main.go
```

## 🔐 Environment Variables

### Backend (.env)

```env
# Server
SERVER_PORT=8080
SERVER_HOST=0.0.0.0
ENVIRONMENT=development

# Database
DATABASE_URL=postgres://user:pass@localhost:5432/wiskost
# OR
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=wiskost
DB_SSLMODE=disable

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRY_HOURS=24

# CORS
FRONTEND_URL=http://localhost:5173

# WhatsApp
WHATSAPP_NUMBER=6281394882490
DEFAULT_MESSAGE=Halo kak, saya tertarik dengan kamar di WISKOST
```

## 📚 API Documentation

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |
| GET | `/api/auth/me` | Get current user |

### Rooms (Public)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/rooms` | List all rooms |
| GET | `/api/rooms/:id` | Get room by ID |
| GET | `/api/rooms/slug/:slug` | Get room by slug |
| GET | `/api/rooms/types` | Get room types |
| GET | `/api/rooms/statuses` | Get room statuses |

### Rooms (Admin - Requires Auth)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/rooms` | Create room |
| PUT | `/api/rooms/:id` | Update room |
| DELETE | `/api/rooms/:id` | Delete room |
| POST | `/api/rooms/:id/images` | Add room image |
| DELETE | `/api/rooms/images/:imageId` | Delete room image |

### Testimonials

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/testimonials` | List testimonials |
| POST | `/api/testimonials` | Create testimonial (Admin) |
| PUT | `/api/testimonials/:id` | Update testimonial (Admin) |
| DELETE | `/api/testimonials/:id` | Delete testimonial (Admin) |

### FAQs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/faqs` | List FAQs |
| GET | `/api/faqs/categories` | Get FAQ categories |
| POST | `/api/faqs` | Create FAQ (Admin) |
| PUT | `/api/faqs/:id` | Update FAQ (Admin) |
| DELETE | `/api/faqs/:id` | Delete FAQ (Admin) |

## 📱 WhatsApp Integration

All CTA buttons link to WhatsApp with prefilled messages:

### Default Message
```
Halo kak, saya tertarik dengan kamar di WISKOST. Apakah masih tersedia?
```

### Room-Specific Message
```
Halo kak, saya ingin tanya ketersediaan kamar tipe [ROOM NAME] di WISKOST.
```

### WhatsApp Link Format
```
https://wa.me/6281394882490?text=encoded_message
```

## 🚀 Deployment

### Frontend (Vercel)

1. Push to GitHub
2. Connect to Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`

### Backend (VPS)

1. Build binary:
```bash
cd backend
go build -o wiskost cmd/main.go
```

2. Setup PostgreSQL on VPS

3. Run with systemd or PM2

4. Configure Nginx reverse proxy:
```nginx
server {
    listen 80;
    server_name api.wiskost.com;
    
    location / {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 🔒 Default Admin Credentials

```
Username: admin
Password: admin123
```

**⚠️ Change this immediately in production!**

## 📝 Database Schema

### Tables
- `users` - Admin users
- `rooms` - Room listings
- `room_images` - Room photos
- `facilities` - Available facilities
- `testimonials` - Tenant reviews
- `faqs` - Frequently asked questions
- `gallery_images` - Gallery photos
- `settings` - Site configuration

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - see LICENSE file

## 📞 Contact

- WhatsApp: +62 813-9488-2490
- Email: info@wiskost.com
- Address: Jl. Industri Raya No. 123, Cikarang

---

Made with ❤️ for WISKOST Boarding House
