# 🌐 **Job Portal Application — Spring Boot Backend**

A backend service for a modern **Job Portal Application**, built with **Spring Boot**, **JPA**, **JWT**, and **MySQL**.
The system provides secure authentication, job posting, job retrieval, menu management, and user account operations.

---

## 📌 **Table of Contents**

* [Overview](#overview)
* [Tech Stack](#tech-stack)
* [Features](#features)
* [API Endpoints](#api-endpoints)
* [Architecture](#architecture)
* [Database Entities](#database-entities)
* [Project Setup](#project-setup)
* [Environment Variables](#environment-variables)
* [Future Enhancements](#future-enhancements)

---

## 🧾 **Overview**

The Job Portal backend provides core functionalities for managing job listings, user authentication, menus based on roles, and job lifecycle operations.
It is designed with a clean layered architecture following production-grade practices.

This backend integrates:

* **JWT** for authentication
* **JPA/Hibernate** for ORM
* **JavaMailSender** for password recovery
* **MySQL** database for persistence
* **GSON** for JSON utilities

---

## 🛠 **Tech Stack**

### **Backend**

* Spring Boot 3.4+
* Spring Data JPA
* Spring Web
* Spring Mail
* JavaMailSender
* Gson
* JWT (io.jsonwebtoken)
* MySQL
* JPA/Hibernate

### **Tools**

* Maven
* Postman
* MySQL Workbench

---

## ⭐ **Core Features**

### 👤 **User Management**

* Signup & Signin
* Forgot password (email-based)
* Get user full name
* Role-based menu assignment

### 🧑‍💼 **Job Management**

* Create job
* Read job details
* Update job
* Delete job
* Get job by ID
* Fetch all jobs

### 📋 **Menu Management**

* Fetch menus for a role
* Fetch menus for a specific user

### 🔐 **Authentication**

* JWT token-based authentication
* Email verification endpoints
* Secure password hashing

---

# 🔗 **API Endpoints**

---

## 🧑‍💼 **Job APIs**

| Method | Endpoint             | Description            |
| ------ | -------------------- | ---------------------- |
| POST   | `/jobs/create`       | Create a new job       |
| DELETE | `/jobs/delete/{id}`  | Delete job by ID       |
| GET    | `/jobs/getdata/{id}` | Get job data by ID     |
| GET    | `/jobs/read`         | Get all jobs           |
| PUT    | `/jobs/update`       | Update an existing job |

---

## 📋 **Menu APIs**

| Method | Endpoint                | Description                  |
| ------ | ----------------------- | ---------------------------- |
| POST   | `/menus/getmenus`       | Get all menus                |
| POST   | `/menus/getmenusbyrole` | Get menus based on user role |

---

## 👤 **User APIs**

| Method | Endpoint                        | Description               |
| ------ | ------------------------------- | ------------------------- |
| GET    | `/users/forgotpassword/{email}` | Send password reset email |
| POST   | `/users/getfullname`            | Get user's full name      |
| POST   | `/users/signin`                 | Sign in user              |
| POST   | `/users/signup`                 | Register new user         |

---

# 🏛 **Architecture**

```
Controller Layer   --> Handles API requests
Service Layer      --> Business logic
Repository Layer   --> JPA database operations
Model Layer        --> Entity classes
Config Layer       --> Security, JWT filters, mail config
Database           --> MySQL
```

This layered architecture ensures **clean separation of concerns**, maintainability, and scalability.

---

# 🗄 **Database Entities (High-Level)**

### User

```
id, fullName, email, password, role, createdAt
```

### Job

```
id, jobTitle, description, location, experience, salary, postedDate
```

### Menu

```
id, label, route, role
```

---

# ⚙️ **Project Setup**

### 1️⃣ Clone the repository

```bash
git clone <repo-url>
cd JobPortalS21
```

### 2️⃣ Configure MySQL

Create a database:

```sql
CREATE DATABASE jobportal;
```

### 3️⃣ Configure `application.properties`

Add your DB, mail, and JWT credentials (see next section).

### 4️⃣ Run the application

```bash
mvn spring-boot:run
```

Server will start at:

```
http://localhost:8080
```

---

# 🔧 **Environment Variables (`application.properties`)**

```
spring.datasource.url=jdbc:mysql://localhost:3306/jobportal
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

spring.mail.host=smtp.gmail.com
spring.mail.username=YOUR_EMAIL
spring.mail.password=YOUR_APP_PASSWORD
spring.mail.port=587
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true

jwt.secret=YOUR_JWT_SECRET
```

---
