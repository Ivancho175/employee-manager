# Employee Manager 🧑‍💼

A full-stack employee management application built with Angular and NestJS, featuring a complete CRUD flow and deployed in a real cloud environment.

---

## 🚀 Live Demo

* Frontend: https://employee-manager-chi-sable.vercel.app/
* Backend API: https://employee-manager-backend-otzc.onrender.com/employees

> ⚠️ This is a demo environment. Data may reset periodically due to backend limitations (free-tier hosting).

---

## 🧠 Project Overview

This project demonstrates a complete client-server architecture:

* Frontend: Angular (Standalone Components + Angular Material)
* Backend: NestJS + TypeORM
* Database: SQLite (ephemeral in production)
* Deployment:

  * Frontend → Vercel
  * Backend → Render

Users can:

* Create employees
* View all employees
* Edit employee data
* Delete employees

---

## 🧩 Tech Stack

### Frontend

* Angular (latest)
* Angular Material
* Reactive Forms
* SCSS

### Backend

* NestJS
* TypeORM
* SQLite
* UUID

### DevOps / Deployment

* Vercel (Frontend)
* Render (Backend)
* GitHub (Version Control)

---

## 📦 Project Structure

employee-manager/
├── backend/     # NestJS API
├── frontend/    # Angular App
└── README.md

---

## ⚙️ Local Setup

### 1. Clone the repository

git clone https://github.com/Ivancho175/employee-manager.git
cd employee-manager

---

### 2. Backend setup

cd backend
npm install
npm run start:dev

Backend runs on:
http://localhost:3000

---

### 3. Frontend setup

cd frontend
npm install
ng serve

Frontend runs on:
http://localhost:4200

---

## 🔌 Environment Notes

* Backend uses SQLite
* In production (Render free tier), the database runs in /tmp, meaning:

  * Data is not persistent
  * Data may reset on service restart

---

## 🧪 API Endpoints

GET     /employees       → Get all employees
GET     /employees/:id   → Get employee by ID
POST    /employees       → Create employee
PATCH   /employees/:id   → Update employee
DELETE  /employees/:id   → Delete employee

---

## ✨ Features

* Full CRUD functionality
* Modal-based form (Angular Material Dialog)
* Form validation (Reactive Forms)
* Date validation (min date)
* Real-time UI updates after operations
* Clean and modular structure

---

## ⚠️ Known Limitations

* No authentication (intentionally omitted)
* SQLite is not persistent in production
* No pagination or filtering

---

## 📌 Future Improvements

* Persistent database (PostgreSQL / Supabase)
* Authentication (JWT)
* Notifications (alerts/snackbar)
* Table enhancements (sorting, filtering)
* Better error handling

---

## 👨‍💻 Author

Ivan D. Velez
GitHub: https://github.com/Ivancho175

---

## 📄 License

This project is open-source and available for learning purposes.
