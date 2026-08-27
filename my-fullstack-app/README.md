# SecureAuth — Full-Stack Authentication App

A complete, production-ready authentication application built with **React + Spring Boot + MySQL**.

---

## Architecture

```
React (Vite) → REST API → Spring Boot → Spring Data JPA / Hibernate → MySQL
```

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 18, Vite, React Router 6, Axios  |
| Backend   | Java 17, Spring Boot 3, Spring Security |
| Auth      | JWT (JJWT 0.11.5), BCrypt              |
| Database  | MySQL 8, JPA / Hibernate               |
| DB Viewer | DBeaver                                 |

---

## Prerequisites

- **Java 17+** — [Download](https://adoptium.net/)
- **Maven 3.8+** — [Download](https://maven.apache.org/download.cgi)
- **Node.js 18+** — [Download](https://nodejs.org/)
- **MySQL 8** — [Download](https://dev.mysql.com/downloads/)
- **DBeaver** (optional, for DB management) — [Download](https://dbeaver.io/)

---

## MySQL Setup

1. Start MySQL service
2. Connect as root:
   ```bash
   mysql -u root -p
   ```
3. Create the database (optional — Spring Boot creates it automatically with `createDatabaseIfNotExist=true`):
   ```sql
   CREATE DATABASE IF NOT EXISTS myapp;
   ```

---

## Environment / Configuration

### Backend — `application.properties`

Open `backend/src/main/resources/application.properties` and update:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/myapp?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_ACTUAL_MYSQL_PASSWORD   # ← change this

app.jwt.secret=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970   # ← change in production
app.jwt.expirationMs=86400000   # 24 hours

app.cors.allowed-origins=http://localhost:5173
```

> **Security Note:** Never commit real passwords or JWT secrets to version control. Use environment variables in production.

---

## Running the Application

### 1. Start the Backend

```bash
cd my-fullstack-app/backend
mvn spring-boot:run
```

The backend will start on **http://localhost:8080**

Hibernate will automatically create/update the `users` table in MySQL.

### 2. Start the Frontend

```bash
cd my-fullstack-app/frontend
npm install
npm run dev
```

The frontend will start on **http://localhost:5173**

Open **http://localhost:5173** in your browser.

---

## API Endpoints

| Method | Endpoint           | Auth Required | Description             |
|--------|--------------------|---------------|-------------------------|
| POST   | /api/auth/signup   | No            | Register a new user     |
| POST   | /api/auth/login    | No            | Login, returns JWT      |
| GET    | /api/auth/me       | Yes (Bearer)  | Get current user info   |

### Example: Signup

```http
POST http://localhost:8080/api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

Response (201 Created):
```json
{ "message": "Account created successfully for John Doe" }
```

### Example: Login

```http
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

Response (200 OK):
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "user": { "id": 1, "name": "John Doe", "email": "john@example.com" }
}
```

### Example: Get Current User

```http
GET http://localhost:8080/api/auth/me
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

Response (200 OK):
```json
{ "id": 1, "name": "John Doe", "email": "john@example.com" }
```

---

## Database Structure

### `users` table (auto-created by Hibernate)

| Column     | Type           | Constraints             |
|------------|----------------|-------------------------|
| id         | BIGINT         | PK, AUTO_INCREMENT      |
| name       | VARCHAR        | NOT NULL                |
| email      | VARCHAR        | NOT NULL, UNIQUE        |
| password   | VARCHAR        | NOT NULL (BCrypt hash)  |
| created_at | DATETIME       | Auto-set on creation    |

---

## DBeaver Setup

1. Open DBeaver → **New Database Connection** → MySQL
2. Connection details:
   - **Host:** localhost
   - **Port:** 3306
   - **Database:** myapp
   - **Username:** root
   - **Password:** your MySQL root password
3. Test Connection → Finish
4. Navigate to `myapp` → `Tables` → `users` to view registered users

---

## Project Structure

```
my-fullstack-app/
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/example/myapp/
│       ├── MyApplication.java
│       ├── controller/AuthController.java
│       ├── service/AuthService.java
│       ├── model/User.java
│       ├── repository/UserRepository.java
│       ├── dto/  (SignupRequest, LoginRequest, AuthResponse, UserDto, MessageResponse)
│       ├── security/ (JwtUtil, JwtAuthFilter, JwtAuthEntryPoint, SecurityConfig)
│       └── exception/ (EmailAlreadyExistsException, GlobalExceptionHandler)
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── pages/ (Home.jsx, Login.jsx, Signup.jsx)
        ├── context/AuthContext.jsx
        ├── routes/ProtectedRoute.jsx
        ├── services/authService.js
        └── styles/index.css
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `Access denied for user 'root'@'localhost'` | Update `application.properties` with your MySQL password |
| `Communications link failure` | Make sure MySQL is running on port 3306 |
| `CORS error` in browser | Verify `app.cors.allowed-origins=http://localhost:5173` in properties |
| `401 Unauthorized` on /me | JWT is missing or expired — log in again |
| `409 Conflict` on signup | Email is already registered |
| Frontend blank page | Check browser console; ensure `npm install` completed |
| `Port already in use` | Change `server.port` in properties (backend) or `port` in vite.config.js |

---

## Security Features

- ✅ BCrypt password hashing (never plain-text storage)
- ✅ JWT authentication with configurable expiry
- ✅ Stateless Spring Security
- ✅ Passwords never returned via API
- ✅ Bean Validation on all endpoints
- ✅ Clean JSON error responses (no stack traces)
- ✅ CORS restricted to known frontend origin
