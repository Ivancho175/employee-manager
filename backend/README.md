# 🧩 Employee Manager API

Backend service for the Employee Manager application, built with **NestJS**, **TypeORM**, and **SQLite**.

This API provides a simple but complete CRUD for managing employees, designed as a portfolio-ready project demonstrating clean architecture, DTO usage, and frontend-backend integration.

---

## 🚀 Tech Stack

* **NestJS** — Node.js framework
* **TypeORM** — ORM for database management
* **SQLite** — lightweight database (for demo purposes)
* **UUID** — unique identifiers for employees

---

## 📦 Features

* Create employee
* Get all employees
* Update employee
* Delete employee
* Persistent storage (SQLite)
* DTO validation structure
* Clean service-controller separation

---

## 🧱 Data Model

Each employee includes:

* `id` (UUID)
* `name`
* `email`
* `role`
* `department`
* `status` (Active / Inactive)
* `hireDate`

---

## 📡 API Endpoints

### Base URL

```bash
http://localhost:3000
```

---

### 🔹 Get all employees

```http
GET /employees
```

---

### 🔹 Create employee

```http
POST /employees
```

#### Body example:

```json
{
  "name": "Ivan",
  "email": "ivan@example.com",
  "role": "Developer",
  "department": "IT",
  "status": "Active",
  "hireDate": "2026-05-14"
}
```

---

### 🔹 Update employee

```http
PATCH /employees/:id
```

---

### 🔹 Delete employee

```http
DELETE /employees/:id
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/employee-manager.git
cd employee-manager/backend
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Run the project

```bash
npm run start:dev
```

---

### 4. Build for production

```bash
npm run build
npm run start:prod
```

---

## 🗄️ Database

* Uses **SQLite**
* File-based persistence
* Ideal for demo and local development

> ⚠️ Note: In production environments (e.g., Render free tier), the filesystem may be ephemeral. Data persistence is not guaranteed.

---

## 🌐 CORS

CORS is enabled to allow communication with the Angular frontend:

```ts
app.enableCors();
```

---

## 🧠 Notes

* Authentication was intentionally omitted to keep the project focused on core CRUD functionality.
* Validation is partially handled on the frontend for simplicity.
* Designed to be easily extendable (e.g., PostgreSQL, authentication, roles).

---

## 🚧 Future Improvements

* Add backend validation (class-validator)
* Replace SQLite with PostgreSQL
* Implement authentication (JWT)
* Add pagination and filtering

---

## 👨‍💻 Author

**Ivan Dario Velez**

---

## 📄 License

This project is for educational and portfolio purposes.
