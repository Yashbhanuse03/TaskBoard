# Backend Developer (Intern) Assignment
**Scalable REST API with Authentication & Role-Based Access**

## 🚀 Overview
This repository contains a full-stack project built for the Backend Developer (Intern) assignment.
It features a robust REST API backend using Node.js, Express, and better-sqlite3 with Role-Based Access Control (RBAC), and a responsive React frontend styled with TailwindCSS.

## ✨ Features
### Backend
- **Authentication:** JWT-based user registration and login with bcrypt payload hashing.
- **Role-Based Access Control:** Differentiated access levels (`user` vs `admin`). Admins can see system-wide tasks and statistics.
- **CRUD Operations:** Complete endpoint lifecycle for a `Tasks` entity.
- **Security & Validation:** Implemented using `express-validator` and parameterized SQLite queries to prevent SQL injection.
- **API Documentation:** Integrated Swagger UI available at `/api-docs`.

### Frontend
- **Modern UI:** Built with React, Next.js, and TailwindCSS for a premium look.
- **Protected Routes:** Dashboard requires a valid JWT token to access.
- **Interactive Dashboard:** Create, update, toggle status, and delete tasks instantly.
- **Role Visibility:** UI adapts based on user role (Admin Dashboard vs User Dashboard).

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js, better-sqlite3, jsonwebtoken, bcryptjs, swagger-ui-express
- **Frontend:** React, Next.js, TailwindCSS, Axios, Lucide React

## 📦 Project Structure
- `/backend`: Contains the REST API, Database schema, Middleware, and Routes.
- `/next_frontend`: Contains the Next.js React frontend.

## ⚙️ How to Run Locally

### 1. Backend Setup
1. CD into the backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Start the server: `npm run start` or `npm run dev` (for nodemon)
*The server will run on http://localhost:5000 and the DB is automatically created.*

**API Documentation:** Open your browser to http://localhost:5000/api-docs

### 2. Frontend Setup
1. CD into the frontend directory: `cd next_frontend`
2. Install dependencies: `npm install`
3. Start the Next.js dev server: `npm run dev`
*The application will open on http://localhost:3000*

## 📈 Scalability Note
To scale this application for production traffic:
1. **Microservices:** Decouple authentication from the core Task business logic into separate services to scale them independently.
2. **Database:** Migrate from SQLite to PostgreSQL. Use Connection Pooling to handle high concurrency.
3. **Caching:** Implement Redis to cache frequently accessed data (e.g., admin statistics, global lookups) to reduce database load.
4. **Load Balancing:** Deploy behind an Nginx reverse proxy or an AWS Application Load Balancer (ALB) to distribute requests across multiple Node.js instances (using PM2 cluster mode or Docker/Kubernetes).
