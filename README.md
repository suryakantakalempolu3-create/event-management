# 🎫 Event Management System

A full-stack web application built with **Node.js**, **Express.js**, **MongoDB**, and vanilla **HTML/CSS/JavaScript**.

---

## 📁 Project Structure

```
event-management/
├── config/
│   └── db.js                   # MongoDB connection
├── controllers/
│   ├── authController.js       # Signup / Login logic
│   ├── eventController.js      # CRUD for events
│   └── registrationController.js # Register / cancel
├── middleware/
│   └── auth.js                 # JWT protect + adminOnly
├── models/
│   ├── User.js                 # User schema
│   ├── Event.js                # Event schema
│   └── Registration.js         # Registration schema
├── routes/
│   ├── auth.js                 # /api/auth/*
│   ├── events.js               # /api/events/*
│   ├── registrations.js        # /api/registrations/*
│   └── admin.js                # /api/admin/*
├── public/
│   ├── login.html
│   ├── signup.html
│   ├── dashboard.html
│   ├── events.html
│   ├── admin.html
│   ├── css/style.css
├── .env
├── seed.js                     # Creates admin user
├── server.js                   # App entry point
└── package.json
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v16+) — https://nodejs.org
- MongoDB Community Server — https://www.mongodb.com/try/download/community
- VS Code (recommended)

### Step 1 — Clone / Open project
```bash
cd event-management
```

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Configure environment
Edit `.env` if needed:
```
MONGO_URI=mongodb://localhost:27017/eventdb
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
```

### Step 4 — Start MongoDB
Make sure MongoDB is running locally on port 27017.

### Step 5 — Seed admin user
```bash
node seed.js
```
This creates: **admin@eventapp.com** / **admin123**

### Step 6 — Start the server
```bash
# Development (auto-restarts)
npm run dev

# OR Production
npm start
```

### Step 7 — Open in browser
```
http://localhost:5000
```

---

## 🔐 Default Accounts

| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Admin | admin@eventapp.com     | admin123  |
| User  | Register via /signup   | your own  |

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint            | Description       | Auth    |
|--------|---------------------|-------------------|---------|
| POST   | /api/auth/signup    | Register user     | Public  |
| POST   | /api/auth/login     | Login             | Public  |
| GET    | /api/auth/me        | Get current user  | Token   |

### Events
| Method | Endpoint            | Description       | Auth    |
|--------|---------------------|-------------------|---------|
| GET    | /api/events         | Get all events    | Public  |
| GET    | /api/events/:id     | Get one event     | Public  |
| POST   | /api/events         | Create event      | Admin   |
| PUT    | /api/events/:id     | Update event      | Admin   |
| DELETE | /api/events/:id     | Delete event      | Admin   |

### Registrations
| Method | Endpoint                    | Description          | Auth  |
|--------|-----------------------------|----------------------|-------|
| POST   | /api/registrations/:eventId | Register for event   | User  |
| GET    | /api/registrations/my       | Get my registrations | User  |
| DELETE | /api/registrations/:id      | Cancel registration  | User  |

### Admin
| Method | Endpoint                   | Description          | Auth  |
|--------|----------------------------|----------------------|-------|
| GET    | /api/admin/users           | Get all users        | Admin |
| GET    | /api/admin/registrations   | All registrations    | Admin |
| GET    | /api/admin/stats           | Dashboard stats      | Admin |

---

## 🧪 Postman Testing

### 1. Login as Admin
```
POST http://localhost:5000/api/auth/login
Body (JSON):
{
  "email": "admin@eventapp.com",
  "password": "admin123"
}
→ Copy the "token" from response
```

### 2. Create an Event
```
POST http://localhost:5000/api/events
Headers: Authorization: Bearer <token>
Body (JSON):
{
  "title": "Tech Summit 2025",
  "description": "Annual technology conference",
  "date": "2025-12-15T10:00:00",
  "location": "Pune, Maharashtra",
  "capacity": 100
}
```

### 3. Register for Event
```
POST http://localhost:5000/api/registrations/<eventId>
Headers: Authorization: Bearer <userToken>
```

---

## 🐛 Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `Cannot connect to MongoDB` | MongoDB not running | Start MongoDB service |
| `Invalid token` | Token expired or wrong | Login again |
| `Email already registered` | Duplicate signup | Use different email |
| `Admin access required` | Not admin role | Login with admin credentials |
| `Event is full` | Capacity reached | Choose another event |
| `MODULE_NOT_FOUND` | npm packages missing | Run `npm install` |
