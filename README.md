# HRMS Lite

## Project Overview

HRMS Lite is a lightweight Human Resource Management System built as a full-stack web application.
The application allows an admin to manage employee records and track daily attendance.

The system provides simple HR operations through a clean web interface and RESTful backend APIs.

---

## Features

* Add new employee
* View employee list
* Delete employee
* Mark employee attendance (Present / Absent)
* View attendance records

---

## Tech Stack

Frontend

* React (Vite)
* Axios

Backend

* Django
* Django REST Framework

Database

* SQLite (development)

Deployment

* Frontend: Vercel
* Backend: Render

---

## Running the Project Locally

### Backend

Navigate to backend folder

```
cd backend
```

Create virtual environment

```
python -m venv venv
```

Activate environment

Windows

```
venv\Scripts\activate
```

Install dependencies

```
pip install -r requirements.txt
```

Run server

```
python manage.py runserver
```

Backend will run at

```
http://127.0.0.1:8000
```

---

### Frontend

Navigate to frontend folder

```
cd frontend
```

Install dependencies

```
npm install
```

Run frontend

```
npm run dev
```

Frontend will run at

```
http://localhost:5173
```

---

## Assumptions / Limitations

* The system assumes a single admin user
* Authentication and authorization are not implemented
* Payroll, leave management, and advanced HR features are out of scope
* The system focuses only on employee management and attendance tracking
