# 🎨 Employee Manager Frontend

Frontend application for the Employee Manager system, built with **Angular** and **Angular Material**.

This app provides a clean and interactive interface to manage employees, fully integrated with a NestJS backend API.

---

## 🚀 Tech Stack

* **Angular (latest version)** — frontend framework
* **Angular Material** — UI components
* **Reactive Forms** — form handling and validation
* **HttpClient** — API communication
* **SCSS** — styling

---

## ✨ Features

* Display employees in a responsive table
* Create new employees via modal dialog
* Edit existing employees (reusing the same modal)
* Delete employees with instant UI update
* Form validation (required fields, email format)
* Datepicker with restricted past dates
* Clean UI with Material Design components

---

## 🧩 UI Highlights

* Full-width employee table
* Floating action button (add employee)
* Modal dialog for create/edit flows
* Action column with edit/delete icons
* Styled inputs and buttons
* Responsive layout

---

## 📡 API Integration

The frontend communicates with the backend via REST API.

### Example base URL:

```ts
https://your-backend-url.onrender.com/employees
```

> ⚠️ Make sure to update the API URL depending on your environment (local vs production).

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/employee-manager.git
cd employee-manager/frontend
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Run the application

```bash
ng serve
```

Then open:

```bash
http://localhost:4200
```

---

### 4. Build for production

```bash
ng build
```

The build output will be in:

```bash
/dist/frontend
```

---

## 🧠 Notes

* The app uses **standalone components** (no NgModules).
* Uses modern Angular control flow (`@for`) instead of `*ngFor`.
* The same dialog component is reused for both create and edit operations.
* Backend validation is minimal; frontend handles most validation for simplicity.

---

## 🚧 Future Improvements

* Add snackbar notifications (success/error feedback)
* Add loading indicators
* Add confirmation dialogs for delete
* Implement filtering/search
* Improve accessibility (ARIA, keyboard navigation)

---

## 🌐 Deployment

The frontend can be deployed using:

* Netlify
* Vercel
* GitHub Pages (static only)

> Requires a deployed backend (e.g., Render)

---

## 👨‍💻 Author

**Ivan Dario Velez**

---

## 📄 License

This project is for educational and portfolio purposes.
