# 🚀 PrimeTrade AI — Task Management API

A **scalable REST API** with JWT Authentication, Role-Based Access Control (RBAC), and full CRUD operations for task management. Built with **Node.js**, **Express.js**, **MongoDB**, and a **React** frontend.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Documentation](#-api-documentation)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Security Practices](#-security-practices)
- [Scalability Notes](#-scalability-notes)
- [Docker Deployment](#-docker-deployment)
- [Default Accounts](#-default-accounts)

---

## ✨ Features

### Backend (Primary)
- ✅ **User Authentication** — Register & Login with bcrypt password hashing + JWT tokens
- ✅ **Role-Based Access Control** — `user` and `admin` roles with middleware-enforced permissions
- ✅ **CRUD APIs** — Full Create, Read, Update, Delete for Tasks entity
- ✅ **API Versioning** — All routes under `/api/v1/` for future version support
- ✅ **Input Validation** — express-validator with detailed error responses
- ✅ **Error Handling** — Centralized error handler with custom `ApiError` class
- ✅ **API Documentation** — Swagger UI at `/api-docs`
- ✅ **Logging** — Winston logger with file rotation (error.log, combined.log)
- ✅ **Pagination, Filtering & Search** — Query tasks with status, priority, search, sorting
- ✅ **Token Refresh** — Refresh token mechanism for seamless auth

### Frontend (Supportive)
- ✅ **React SPA** — Built with Vite + React
- ✅ **Auth Flow** — Register, Login, Auto-redirect
- ✅ **Protected Dashboard** — JWT-required access
- ✅ **Task CRUD UI** — Create, edit, delete tasks with modals
- ✅ **Admin Panel** — User management, system statistics
- ✅ **Toast Notifications** — Success/error feedback on every action
- ✅ **Responsive Design** — Works on desktop and mobile

### Security & Scalability
- ✅ **Helmet** — Security HTTP headers
- ✅ **Rate Limiting** — Global + auth-specific rate limits
- ✅ **Mongo Sanitize** — NoSQL injection prevention
- ✅ **HPP** — HTTP parameter pollution protection
- ✅ **CORS** — Configured origin restrictions
- ✅ **Docker Ready** — Full Docker Compose setup

---

## 🛠 Tech Stack

| Layer      | Technology                                      |
|------------|------------------------------------------------|
| Runtime    | Node.js 20+                                    |
| Framework  | Express.js 4                                   |
| Database   | MongoDB with Mongoose ODM                      |
| Auth       | JWT (jsonwebtoken) + bcryptjs                  |
| Validation | express-validator                              |
| Docs       | Swagger (swagger-jsdoc + swagger-ui-express)   |
| Logging    | Winston                                        |
| Security   | Helmet, express-rate-limit, express-mongo-sanitize, hpp |
| Frontend   | React 18 + Vite + React Router + Axios         |
| Container  | Docker + Docker Compose                        |

---

## 📁 Project Structure

```
AssignmentPrimeTradeAI/
├── backend/
│   ├── src/
│   │   ├── config/          # App config, DB connection, Swagger
│   │   ├── controllers/     # Route handlers (auth, tasks, admin)
│   │   ├── middleware/       # Auth, error handler, validator
│   │   ├── models/          # Mongoose schemas (User, Task)
│   │   ├── routes/          # Express routes with Swagger docs
│   │   ├── seeders/         # Admin user seeder
│   │   ├── utils/           # Logger, ApiError, ApiResponse, asyncHandler
│   │   ├── validators/      # express-validator chains
│   │   └── server.js        # App entry point
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar, TaskModal
│   │   ├── context/         # AuthContext (React Context)
│   │   ├── pages/           # Landing, Login, Register, Dashboard, AdminPanel
│   │   ├── services/        # Axios API client with interceptors
│   │   ├── App.jsx          # Router & route guards
│   │   ├── index.css        # Design system (dark theme)
│   │   └── main.jsx         # React entry point
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ (recommended: 20)
- **MongoDB** running locally or [MongoDB Atlas](https://www.mongodb.com/atlas) connection
- **npm** or **yarn**

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/AssignmentPrimeTradeAI.git
cd AssignmentPrimeTradeAI
```

### 2. Backend Setup
```bash
cd backend
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secrets

# Seed admin user (optional)
npm run seed

# Start development server
npm run dev
```

The backend runs at: **http://localhost:5000**  
Swagger docs at: **http://localhost:5000/api-docs**

### 3. Frontend Setup
```bash
cd frontend
npm install

# Start development server
npm run dev
```

The frontend runs at: **http://localhost:5173**

---

## 📖 API Documentation

Interactive Swagger documentation is available at:

```
http://localhost:5000/api-docs
```

You can test all endpoints directly from the Swagger UI by clicking "Authorize" and entering your JWT token.

---

## 🔗 API Endpoints

### Authentication (`/api/v1/auth`)

| Method | Endpoint             | Access  | Description           |
|--------|---------------------|---------|-----------------------|
| POST   | `/auth/register`     | Public  | Register new user     |
| POST   | `/auth/login`        | Public  | Login user            |
| POST   | `/auth/refresh-token`| Public  | Refresh access token  |
| GET    | `/auth/me`           | Private | Get current profile   |
| PUT    | `/auth/me`           | Private | Update profile        |

### Tasks (`/api/v1/tasks`)

| Method | Endpoint          | Access        | Description              |
|--------|-------------------|---------------|--------------------------|
| GET    | `/tasks`          | Private       | Get user's tasks (paginated) |
| POST   | `/tasks`          | Private       | Create a task            |
| GET    | `/tasks/stats`    | Private       | Get task statistics      |
| GET    | `/tasks/:id`      | Private       | Get single task          |
| PUT    | `/tasks/:id`      | Private       | Update a task            |
| DELETE | `/tasks/:id`      | Private       | Delete a task            |
| GET    | `/tasks/admin/all`| Private/Admin | Get all tasks (admin)    |

### Admin (`/api/v1/admin`)

| Method | Endpoint                    | Access        | Description             |
|--------|-----------------------------|---------------|-------------------------|
| GET    | `/admin/stats`              | Private/Admin | Dashboard statistics    |
| GET    | `/admin/users`              | Private/Admin | List all users          |
| GET    | `/admin/users/:id`          | Private/Admin | Get user details        |
| PUT    | `/admin/users/:id/role`     | Private/Admin | Update user role        |
| PUT    | `/admin/users/:id/deactivate`| Private/Admin| Deactivate user         |

### Response Format

All API responses follow a consistent format:

```json
{
  "success": true,
  "message": "Description of result",
  "data": { ... },
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "totalPages": 5,
    "hasNext": true,
    "hasPrev": false
  }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    { "field": "email", "message": "Email is required", "value": "" }
  ]
}
```

---

## 🗄 Database Schema

### User Schema
```javascript
{
  name:      String (required, 2-50 chars),
  email:     String (required, unique, lowercase),
  password:  String (required, min 6 chars, bcrypt hashed),
  role:      String (enum: ['user', 'admin'], default: 'user'),
  isActive:  Boolean (default: true),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Task Schema
```javascript
{
  title:       String (required, 1-200 chars),
  description: String (max 2000 chars),
  status:      String (enum: ['pending', 'in-progress', 'completed'], default: 'pending'),
  priority:    String (enum: ['low', 'medium', 'high'], default: 'medium'),
  dueDate:     Date (optional),
  user:        ObjectId (ref: 'User', required, indexed),
  createdAt:   Date (auto),
  updatedAt:   Date (auto)
}
```

### Indexes
- `User.email` — Unique index for fast lookups
- `Task.user + Task.status` — Compound index for filtered queries
- `Task.user + Task.createdAt` — Compound index for sorted queries

---

## 🔒 Security Practices

| Practice                  | Implementation                                          |
|---------------------------|--------------------------------------------------------|
| Password Hashing          | bcryptjs with 12 salt rounds                           |
| JWT Tokens                | Access (7d) + Refresh (30d) token pattern              |
| Token Storage             | Client-side localStorage with HttpOnly option ready    |
| Input Validation          | express-validator on all endpoints                     |
| NoSQL Injection           | express-mongo-sanitize strips `$` and `.` from input   |
| HTTP Headers              | Helmet sets security headers (CSP, HSTS, etc.)         |
| Rate Limiting             | 100 req/15min global, 20 req/15min for auth            |
| Parameter Pollution       | hpp middleware prevents query parameter attacks         |
| CORS                      | Restricted to frontend origin only                     |
| Password Exclusion        | `select: false` on password field in Mongoose          |
| Error Sanitization        | Stack traces only shown in development mode            |
| Request Size Limit        | Body limited to 10KB to prevent payload attacks        |

---

## 📈 Scalability Notes

This project is designed with scalability in mind:

### Current Architecture
- **Modular Structure** — Controllers, routes, middleware, and models are separated for easy extension
- **API Versioning** — `/api/v1/` prefix allows deploying v2 without breaking existing clients
- **Database Indexing** — Compound indexes for frequently queried fields
- **Pagination** — All list endpoints support cursor-based pagination
- **Async/Await** — Non-blocking I/O throughout

### Production Scaling Strategies

1. **Horizontal Scaling**
   - Deploy multiple backend instances behind a load balancer (Nginx, AWS ALB)
   - MongoDB replica sets for database high availability
   - Stateless JWT auth enables easy horizontal scaling

2. **Caching (Redis)**
   - Cache frequently accessed data (user sessions, task stats)
   - Redis can also serve as a rate limiting store for distributed deployments
   - Example integration point: `src/middleware/cache.js`

3. **Microservices Evolution**
   ```
   Current:  Monolith API
   Future:   Auth Service → Task Service → Notification Service
   ```
   - Each module (auth, tasks, admin) is self-contained and can be extracted
   - Event-driven communication via RabbitMQ/Kafka between services

4. **Containerization & Orchestration**
   - Docker Compose for development
   - Kubernetes (K8s) for production orchestration
   - Auto-scaling pods based on CPU/memory metrics

5. **Database Optimization**
   - MongoDB sharding for large datasets
   - Read replicas for query-heavy workloads
   - Atlas Search for full-text search capabilities

6. **Monitoring & Observability**
   - Winston logging already configured for ELK stack integration
   - Health check endpoint (`/health`) for uptime monitoring
   - Ready for Prometheus metrics + Grafana dashboards

---

## 🐳 Docker Deployment

### Quick Start with Docker Compose

```bash
# Build and start all services
docker-compose up --build -d

# Seed admin user
docker exec primetrade-backend node src/seeders/adminSeeder.js

# View logs
docker-compose logs -f backend
```

### Services
| Service   | Port  | Description           |
|-----------|-------|-----------------------|
| Frontend  | 80    | React app (Nginx)     |
| Backend   | 5000  | Express API           |
| MongoDB   | 27017 | Database              |

---

## 👤 Default Accounts

After running the seeder (`npm run seed`):

| Role  | Email                  | Password    |
|-------|------------------------|-------------|
| Admin | admin@primetrade.ai    | Admin@123   |

> ⚠️ **Change these credentials in production!**

---

## 📝 License

This project is built as a technical assignment for PrimeTrade AI.

---

Built with ❤️ by Anush
