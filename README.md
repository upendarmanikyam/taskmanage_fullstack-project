# Task Manager Application

## Overview
A full-stack application for managing tasks, allowing users to create, update, delete, and view tasks through a simple user interface connected to backend APIs.

---

## Features
- Create, update, and delete tasks
- View task list
- REST API integration between frontend and backend
- Input validation and structured responses
- Centralized exception handling

---

## Tech Stack

**Backend**
- Java
- Spring Boot
- Hibernate (JPA)
- REST APIs

**Frontend**
- HTML
- CSS
- JavaScript

**Database**
- MySQL

---

## Architecture
The application follows a layered backend structure:

Controller → handles API requests  
Service → contains business logic  
Repository → manages database operations  

Frontend communicates with backend using HTTP requests.

---

## Sample API Endpoints
- POST /tasks  
- GET /tasks  
- PUT /tasks/{id}  
- DELETE /tasks/{id}  

---

## How to Run

### Backend

mvn clean install
mvn spring-boot:run


### Frontend
Open the HTML file in browser or run using local server.

---

## Configuration
Update database details in:

application.properties


---

## Author
Upendar Manikyam
