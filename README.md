# Student Management System

A full-stack web application built to manage student records with an authenticated admin interface. Built with React, FastAPI, and TiDB Cloud, and deployed using Vercel and Render.

## Live Demo

- **Frontend:** https://student-management-system-pearl-eight-32.vercel.app/
- **Backend API:** https://student-management-system-oyus.onrender.com
- **API Documentation:** https://student-management-system-oyus.onrender.com/docs

## Features

- Admin authentication and login
- Student record management
- CRUD operations for student data
- REST API integration between frontend and backend
- Database integration using SQLAlchemy
- Secure password hashing
- JWT-based authentication
- CORS configuration for frontend-backend communication
- Responsive user interface

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Frontend logic |
| HTML5 | Structure |
| CSS3 | Styling |
| Python | Backend programming |
| FastAPI | REST API development |
| SQLAlchemy | ORM |
| MySQL / TiDB Cloud | Database |
| JWT | Authentication |
| Argon2 | Password hashing |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## Architecture

```text
React Frontend (Vercel)
        |
        | HTTP Requests / REST APIs
        |
FastAPI Backend (Render)
        |
        | SQLAlchemy
        |
TiDB Cloud (MySQL-compatible Database)
```

## Project Structure

```text
Student-Management-System/
│
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── database.py
│   ├── schemas.py
│   ├── auth.py
│   ├── requirements.txt
│   └── .env
│
├── student-management-frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Maharaja6/Student-Management-System.git

cd Student-Management-System
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment:

**Windows:**

```bash
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure environment variables in a `.env` file:

```env
DATABASE_URL=your_database_connection_string
SECRET_KEY=your_secret_key
```

Run the backend server:

```bash
uvicorn main:app --reload
```

Backend runs at:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd student-management-frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend runs at the local URL provided by Vite.

## Database

The application uses TiDB Cloud, a MySQL-compatible cloud database, for storing and managing application data.

SQLAlchemy is used to interact with the database through ORM-based operations.

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | TiDB Cloud |

The React frontend is deployed on Vercel, the FastAPI backend is hosted on Render, and the database is hosted on TiDB Cloud.

## API Documentation

FastAPI automatically generates interactive API documentation using Swagger UI.

Explore the API endpoints:

https://student-management-system-oyus.onrender.com/docs

## Author

**Maharaja**

GitHub: https://github.com/Maharaja6

---

If you find this project useful, feel free to explore the repository.
