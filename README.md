# Student Management System

A full-stack web application built to manage student records with an authenticated admin interface. Built using React, FastAPI, and TiDB Cloud, with Docker and Docker Compose support for local development and deployment.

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
- Secure password hashing using Argon2
- JWT-based authentication
- CORS configuration for frontend-backend communication
- Responsive user interface
- Docker containerization for frontend and backend
- Docker Compose for running the full-stack application locally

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
| Docker | Containerization |
| Docker Compose | Multi-container orchestration |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## Architecture

```text
React Frontend
      |
      | HTTP Requests / REST APIs
      |
FastAPI Backend
      |
      | SQLAlchemy
      |
TiDB Cloud (MySQL-compatible Database)
```

### Docker Architecture

```text
        Docker Compose
             |
      +------+------+
      |             |
 Frontend       Backend
 Container      Container
 (Port 5173)    (Port 8000)
      |             |
      +------|------+
             |
        REST API
             |
        TiDB Cloud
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
│   ├── Dockerfile
│   └── .dockerignore
│
├── student-management-frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── Dockerfile
│   └── .dockerignore
│
├── docker-compose.yml
└── README.md
```

## Installation and Setup

### Option 1: Run Using Docker Compose (Recommended)

Docker Compose allows you to run the frontend and backend containers together.

#### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- Git

#### 1. Clone the Repository

```bash
git clone https://github.com/Maharaja6/Student-Management-System.git

cd Student-Management-System
```

#### 2. Configure Environment Variables

Configure the required backend environment variables, including your database connection string and secret key, according to your backend configuration.

Example:

```env
DATABASE_URL=your_database_connection_string
SECRET_KEY=your_secret_key
```

Make sure your environment configuration is available to the backend container as required by your Docker Compose setup.

#### 3. Build and Start Containers

```bash
docker compose up --build -d
```

This command builds the Docker images and starts the frontend and backend containers in the background.

#### 4. Access the Application

| Component | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| API Documentation | http://localhost:8000/docs |

#### 5. Docker Compose Commands

Stop and remove containers:

```bash
docker compose down
```

View running containers:

```bash
docker compose ps
```

View container logs:

```bash
docker compose logs -f
```

Rebuild and restart containers after code changes:

```bash
docker compose up --build -d
```

---

### Option 2: Run Without Docker

#### 1. Clone the Repository

```bash
git clone https://github.com/Maharaja6/Student-Management-System.git

cd Student-Management-System
```

#### 2. Backend Setup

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

Configure the environment variables in a `.env` file:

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

#### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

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

## Docker

The application supports Docker containerization for both frontend and backend components.

Docker Compose is used to orchestrate both services, allowing the full-stack application to run locally with a single command.

```bash
docker compose up --build -d
```

## Author

**Maharaja**

GitHub: https://github.com/Maharaja6

---

If you find this project useful, feel free to explore the repository.
