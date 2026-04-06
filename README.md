# Qubitz Solutions -- MERN Stack Web Application

## 📌 Project Overview

Qubitz Solutions is a full-stack corporate platform that includes:

- 🔐 Admin Authentication (JWT-based)
- 📝 Blog & Article Management
- 💼 Career & Job Management System
- 👨‍💻 Candidate Application Tracking
- 📅 Event Management
- 📩 Meeting Request & Booking System

The application follows a structured MVC architecture and is deployed on AWS infrastructure.

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed on your local machine. These versions are required to maintain environment parity with our production clusters.

| Requirement | Version | Description |
| :--- | :--- | :--- |
| **Node.js** | `^18.16.0` | JavaScript runtime (LTS preferred) |
| **NPM** | `^9.x` | Package manager for dependency orchestration |
| **MongoDB** | `^6.0` | Distributed NoSQL database (Local or Atlas) |
| **Git** | `^2.30` | Version control for source management |

> **Note:** If you are using a Mac with Apple Silicon (M1/M2/M3), ensure you are running Node.js via Rosetta 2 or have the ARM64 native build installed to avoid architecture mismatches.

---

## 🏗️ Tech Stack

### Frontend

- React.js (Vite)
- React Router
- Axios
- tailwindCSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemon
- Cloudinary
- JWT Authentication

### Backend Configuration
```
cd backend
npm install
npm run dev
```

### Frontend Configuration
```
cd frontend
npm install
npm run dev
```
---

## 🏛️ System Architecture
```
Client (Browser)
        ↓
React Frontend (Vite)
        ↓
Express REST API
        ↓
MongoDB Database
```
---

## 📦 Backend Architecture (MVC)
Models

```
User → Admin authentication

Article → Blog content

JobOpening → Career opportunities

Candidate → Job applicants

Event → Company events

Meeting → Client meeting requests
```

Controllers
Each controller:

- Handles business logic
- Interacts with database
- Returns structured API responses
- Handles error management

Routes
RESTful API design:
```
POST   /api/auth/login
GET    /api/articles
POST   /api/articles
PUT    /api/articles/:id
DELETE /api/articles/:id

GET    /api/jobs
POST   /api/jobs

POST   /api/candidates
POST   /api/meetings
```
---

## 🖥️ Frontend Architecture

The frontend is modular and component-driven.

Structure Highlights

```
pages/ → Route-level components

Components/ → Reusable UI sections

common/ → Shared components (Header, Footer, Login, ProtectedRoute)

adminSubContents/ → Admin management modules
```

Design Principles

- Component Reusability
- Separation of Concerns
- Clean Folder Organization
- Route-based Code Structuring
---

## 📊 Core Functional Modules
1️⃣ Blog & Articles System
- Admin CRUD operations
- Public blog display
- MongoDB persistence

2️⃣ Career Management
- Admin posts jobs
- Candidates apply
- Application tracking system

3️⃣ Meeting Request System
- Client submits form
- Stored in database
- Admin review panel

4️⃣ Event Management
- Create / Update / Delete events
- Display on frontend

5️⃣ Admin Dashboard
- Manage Articles
- Manage Jobs
- Manage Events
- View Applications
- View Meetings

---

## 📂 Project Structure

```text
Qubitz_Solutions-main/
├── backend/                # Server-side logic (Node.js/Express)
│   ├── src/
│   │   ├── config/         # Environment variables & DB connections
│   │   ├── controllers/    # Business logic & Request handling
│   │   ├── models/         # Schema definitions (ODM/ORM)
│   │   ├── routes/         # API Endpoint definitions
│   │   └── index.js        # Application entry point
└── frontend/               # Client-side interface (React.js)
    ├── src/
    │   ├── Components/     # Reusable UI components
    │   ├── pages/          # View-level components (Route-specific)
    │   ├── common/         # Utilities, constants, and shared hooks
    │   └── App.jsx         # Main React router and layout
```
---

## 🔐 Features

- Secure Admin Login
- Protected Routes
- CRUD Operations
- REST API Architecture
- MongoDB Integration
- Meeting Booking System
- Job Application Portal

---

## ⚙️ Environment Variables

Backend .env:

```
RECEIVE_EMAIL=meeting request comming mail address
EMAIL_USER=meeting address sending mail address
EMAIL_PASS=USER email app password(SMTP)

CLOUDINARY_CLOUD_NAME=clodinary user name (Used for save images and resume pdfs)
CLOUDINARY_API_KEY=the clodinary api key form clodinary account
CLOUDINARY_API_SECRET=clodinary secert key form clodinary account

MONGO_URI=mongoDB altes cloud uri
JWT_SECRET=random 32+ character string 
```
Frontend .env:
```
VITE_API_URL=backend deployed url
```
---

## 🌍 Deployment Architecture

| Component | Hosting |
|-----------|----------|
| Frontend  | AWS EC2 + Nginx |
| Backend   | AWS EC2 + PM2 |
| Database  | MongoDB Atlas |

---
## 🛡️ Security Considerations
- JWT-based authentication
- Password hashing
- Protected admin routes
- Environment variable usage
- Structured error handling

---

## 📌 Production Highlights

- RESTful API Design
- MVC Backend Structure
- Scalable Modular Frontend
- Cloud Media Storage
- Email Notification System
- Server Process Management (PM2)
- Reverse Proxy (Nginx)

---

## 👨‍💻 Author

Developed as a production-ready corporate MERN application.










