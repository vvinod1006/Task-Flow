# TaskFlow – Task Management Application

This project contains:

- `taskmanagement/` – Spring Boot REST API (Java 21, Spring Security, JWT, Spring Data JPA, MySQL)
- `task-management-frontend/` – React + Vite frontend

## 1. Database setup

Make sure MySQL Server is running, then create the database:

```sql
CREATE DATABASE IF NOT EXISTS task_management_db;
```

The backend defaults to the local MySQL settings from the supplied project:

- URL: `jdbc:mysql://localhost:3306/task_management_db`
- Username: `root`
- Password: `admin`

If your local MySQL credentials are different, set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` environment variables before starting the backend. Hibernate creates/updates the tables automatically with `ddl-auto=update`.

## 2. Start the backend

Open the `taskmanagement` folder as an existing Maven project in Eclipse / Spring Tool Suite and run `TaskmanagementApplication.java` as a Spring Boot App.

Or, from PowerShell in the `taskmanagement` folder:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend runs at `http://localhost:8080`.

The JWT key in `src/main/resources/application.properties` is a valid 256-bit development key. For deployment, set a private Base64-encoded key of at least 32 bytes using the `JWT_SECRET` environment variable. Do not publish a production secret in source control.

## 3. Start the frontend

Open a terminal in `task-management-frontend` and run:

```powershell
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The backend CORS configuration allows that local development origin.

## 4. Authentication notes

- Registration trims and normalizes email addresses and stores passwords using BCrypt.
- Login uses a case-insensitive email lookup and BCrypt password verification.
- If an account from an earlier development version contains a plain-text password, a successful login upgrades it to BCrypt. New registrations never store plain-text passwords.
- Successful login returns a JWT access token. The React API client sends it as `Authorization: Bearer <token>` for protected requests.

## 5. Main application routes

Frontend: `/register`, `/login`, `/dashboard`, `/tasks`, `/profile`.

Backend API:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/dashboard`
- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/{taskId}`
- `PUT /api/tasks/{taskId}`
- `PATCH /api/tasks/{taskId}/status`
- `DELETE /api/tasks/{taskId}`

## 6. Important

Keep the backend running while using the frontend. Existing user and task data remains in MySQL; replacing the project ZIP does not delete your database.
