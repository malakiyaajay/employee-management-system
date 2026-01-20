# Employee Management System

A full-stack **Employee Management System** built using **Spring Boot (Backend)** and **React.js (Frontend)**.
This application performs complete **CRUD operations** with proper **database connectivity**.

---

## 🚀 Features

* Add new employee
* Update employee details
* Delete employee
* View all employees
* Search employee
* Employee address management
* RESTful APIs
* Clean and simple UI

---

## 🛠️ Tech Stack

### Backend

* Java
* Spring Boot
* Spring Data JPA
* Hibernate
* MySQL
* Maven

### Frontend

* React.js
* Axios
* HTML
* CSS
* JavaScript

---

## 📁 Project Structure

```
Employee Management System
│
├── Employee Backend
│   ├── src/main/java
│   ├── src/main/resources
│   └── pom.xml
│
├── employee frontend
│   ├── src
│   ├── public
│   └── package.json
│
└── README.md
```

---

## ⚙️ Backend Setup (Spring Boot)

1. Open **Employee Backend** folder
2. Configure database in `application.properties`

```
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=root
spring.datasource.password=your_password
```

3. Run the application:

```bash
mvn spring-boot:run
```

Backend will start on:

```
http://localhost:8080
```

---

## 🌐 Frontend Setup (React)

1. Open **employee frontend** folder
2. Install dependencies:

```bash
npm install
```

3. Start React app:

```bash
npm start
```

Frontend will start on:

```
http://localhost:3000
```

---

## 🔗 API Example

```
GET    /employees
POST   /employees
PUT    /employees/{id}
DELETE /employees/{id}
```

---

## 📌 Future Improvements

* Authentication & Authorization
* Role-based access
* Deployment on cloud
* UI enhancements

---

## 👨‍💻 Author

**Ajay Malakiya**
GitHub: [https://github.com/malakiyaajay](https://github.com/malakiyaajay)

---

## 📄 License

This project is for learning and educational purposes.
