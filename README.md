Scalable Web Application – Frontend Developer Intern Assignment

This project is a scalable web application built as part of the Frontend Developer Intern assignment.
It demonstrates modern frontend development, secure authentication, and integration with a basic backend API.

The focus of this project is frontend quality, clean UI/UX, and proper frontend–backend integration, along with a lightweight but structured backend.

Features Implemented

1. Authentication

  User registration and login

  JWT-based authentication

  Protected routes (dashboard accessible only after login)

  Logout functionality

2. Dashboard

  User profile fetched from backend

  Sidebar-based navigation

  Responsive layout (desktop & mobile)

  Clean and modern UI

3. CRUD Functionality (Sample Entity: Tasks)

  Create tasks

  View tasks (user-specific)

  Update task status

  Delete tasks

  Search and filter tasks

4. Security

  Password hashing using bcrypt

  JWT authentication middleware

  Protected backend routes

  Environment-based configuration

Tech Stack

1. Frontend

  React.js (Vite)

  Tailwind CSS

  React Router

  Context API (Authentication)

  Axios

2. Backend

  Node.js

  Express.js

  MongoDB (MongoDB Atlas)

  Mongoose

  JWT (jsonwebtoken)

  bcrypt

PROJECT STRUCTURE

Root

README: README.md — project overview and scaling notes
Postman collection: Scalable-Web-App-API.postman_collection.json
Postman README: README.md
Env example: .env.example
Frontend

Folder: frontend
Config & build:
package.json
vite.config.js
tailwind.config.js
Entry:
main.jsx
index.html
App & routing:
App.jsx
ProtectedRoute.jsx

Project structure (human-friendly)

This repository follows a simple, practical layout. It separates frontend and backend concerns so you
can work on or deploy each side independently.

- frontend/ — React + Vite app
  - src/ — application source (components, pages, services, context)
  - public/ — static assets
  - index.html, vite.config.js, package.json — build + dev config

- server/ — Express API server
  - controllers/ — request handlers for auth, user, tasks
  - models/ — Mongoose schemas (User, Task)
  - routes/ — Express route definitions
  - middleware/ — auth and error handling
  - config/ — DB connection and environment setup
  - server.js, app.js, package.json

- postman/ — Postman collection for manual API testing
- .env.example — required environment variables (do not commit .env)

Why this layout

- Clear separation makes it easy to run or review the frontend and backend
  independently.
- The `services/api.js` client centralizes HTTP logic and token handling.
- `AuthContext` keeps authentication state consistent across refreshes.

How to run locally (quick)

1. Start the backend

```powershell
cd server
npm install
cp .env.example .env   # add your values
npm run dev
```

2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

These instructions are intentionally short — see the `server` and `frontend`
folders for more details and scripts.


This structure keeps the project modular and easy to scale.

Setup Instructions

1. Clone the Repository
  git clone <your-github-repo-url>
  cd scalable-web-application

2. Backend Setup
  cd server
  npm install


Create a .env file using .env.example:

  PORT=5000
  MONGO_URI=your_mongodb_connection_string
  JWT_SECRET=your_secret_key
  NODE_ENV=development


Run backend:

npm run dev

3. Frontend Setup
cd frontend
npm install
npm run dev

API Documentation

A Postman collection is included in the repository for testing all APIs:

Register

Login

Get Profile

Task CRUD operations

Authentication is handled using:

Authorization: Bearer <JWT_TOKEN>

Note on Scaling Frontend–Backend Integration (Production)

The frontend and backend can be deployed independently and communicate through a well-defined REST API. Environment-based configuration would manage API URLs across environments. A centralized API service layer on the frontend would handle authentication tokens and error handling. The backend can be horizontally scaled behind a load balancer as traffic increases. Caching can be added later to reduce repeated API and database calls.
