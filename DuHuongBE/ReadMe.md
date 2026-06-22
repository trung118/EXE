# DuHuong Backend — Setup Guide

## Prerequisites

Install these before anything else:

| Tool | Version | Download |
|------|---------|----------|
| Java JDK | 21 | https://adoptium.net |
| Maven | 3.9+ | https://maven.apache.org/download.cgi |
| SQL Server | 2019+ | https://www.microsoft.com/en-us/sql-server/sql-server-downloads |

Verify installs:
```cmd
java -version
mvn -version
```

---

## Step 1 — Set up the database

Open SQL Server Management Studio (SSMS) or run via cmd:

```cmd
sqlcmd -S localhost -U sa -P 12345 -Q "CREATE DATABASE DuHuong;"
```

If `sqlcmd` is not in PATH, find it at:
```
C:\Program Files\Microsoft SQL Server\Client SDK\ODBC\170\Tools\Binn\sqlcmd.exe
```

---

## Step 2 — Clone & enter the project

```cmd
git clone <repo-url>
cd DuHuongBE
```

---

## Step 3 — Run the backend

```cmd
mvn spring-boot:run
```

First run takes a few minutes — Maven downloads all dependencies.

The server is ready when you see:
```
Started DuHuongBeApplication in X.XXX seconds
```

It runs on: **http://localhost:8080**

---

## Step 4 — Verify it works

```cmd
curl http://localhost:8080/api/categories
```

Expected: `{"success":true,"data":[...]}`

---

## Common errors

### `java` is not recognized
Java is not installed or not in PATH.
Fix: Install JDK 21 from https://adoptium.net and restart cmd.

### `mvn` is not recognized
Maven is not installed or not in PATH.
Fix: Install Maven and add `M2_HOME/bin` to your system PATH, then restart cmd.

### `Cannot open database "DuHuong"`
The database does not exist yet.
Fix: Run Step 1 again. Make sure SQL Server service is running:
```cmd
net start MSSQLSERVER
```

### `Login failed for user 'sa'`
SQL Server is not configured to allow SQL auth, or the password is wrong.
Fix: Open SSMS → right-click server → Properties → Security → enable "SQL Server and Windows Authentication mode". Then restart SQL Server.

### Port 8080 already in use
Another app is using port 8080.
Fix — find and kill the process:
```cmd
netstat -ano | findstr :8080
taskkill /PID <PID from above> /F
```
Or change the port in `src/main/resources/application.properties`:
```properties
server.port=8081
```

---

## Stopping the server

Press `Ctrl + C` in the cmd window running the server.

---

## Notes for the frontend

- Base URL: `http://localhost:8080`
- All protected endpoints require header: `Authorization: Bearer <token>`
- Get a token by calling `POST /api/auth/login` with `{"email":"...","password":"..."}`
- The database resets every restart (`ddl-auto=create`) — re-seed data after each restart.
  Ask the backend dev to change this to `update` once data seeding is stable.