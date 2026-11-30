# 🎬 CineVault — Full-Stack Movie Watchlist API & Web App

A production-ready RESTful API and interactive web application built with **Node.js**, **Express 5**, **MongoDB Atlas**, and **JWT Authentication**.

## ✨ Key Features
- **User Authentication & Security:** Registration & Login with `bcryptjs` password hashing and stateless **JWT (JSON Web Tokens)**.
- **Role & Route Protection:** Custom middleware (`authenticate`, `validateId`) guarding protected endpoints.
- **Full CRUD Operations:** Create, Read, Update (toggle watched status), and Delete movies persisted in **MongoDB Atlas**.
- **MVC Architecture:** Clean separation of concerns across `models/`, `controllers/`, `routes/`, and `middleware/`.
- **Production Hardening:** Input validation & schema constraints with Mongoose, centralized error handling, `helmet` security headers, `cors`, and `.env` configuration.
- **Interactive Frontend:** Vanilla JS + CSS dark-mode dashboard served via `express.static`.

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js (v5)
- **Database:** MongoDB Atlas + Mongoose ODM
- **Security:** `jsonwebtoken`, `bcryptjs`, `helmet`, `cors`, `dotenv`
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` + `localStorage`)

## 📁 Project Structure
```text
├── controllers/
│   ├── auth.controller.js      # Register & Login logic
│   └── movies.controller.js    # Movie CRUD logic
├── middleware/
│   ├── auth.js                 # JWT Bearer token verification
│   └── validateId.js           # MongoDB ObjectId validation
├── models/
│   ├── movie.model.js          # Movie Mongoose schema
│   └── user.model.js           # User Mongoose schema
├── public/
│   ├── movies.html             # CineVault UI
│   ├── movies.css              # Dark cinema styling
│   └── movies-app.js           # Frontend API integration
├── routes/
│   ├── auth.routes.js          # /api/auth endpoints
│   └── movies.routes.js        # /api/movies endpoints
└── movies.js                   # Express server entry point
```

## 🔌 API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Log in and receive a JWT token |
| `GET` | `/api/movies` | Public | Fetch all movies |
| `GET` | `/api/movies/:id` | Public | Fetch a single movie by ID |
| `POST` | `/api/movies` | Protected (JWT) | Add a new movie |
| `PUT` | `/api/movies/:id` | Protected (JWT) | Update movie / toggle watched |
| `DELETE` | `/api/movies/:id` | Protected (JWT) | Delete a movie |

## 🚀 Local Setup
1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the root directory:
   ```env
   PORT=4000
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_jwt_secret
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:4000/movies.html` in your browser.
