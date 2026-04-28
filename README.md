# Task Manager Application

## Overview
A backend application for managing tasks, supporting create, update, delete, and retrieval operations through REST APIs.

---

## Features
- Create, update, and delete tasks
- Retrieve task list
- Input validation for requests
- Structured API responses with proper HTTP status codes
- Centralized exception handling

---

## Tech Stack
- Java
- Spring Boot
- Hibernate (JPA)
- MySQL
- REST APIs

---

## Architecture
Follows layered structure:

Controller → handles API requests  
Service → contains business logic  
Repository → manages database operations  

---

## Sample API Endpoints
- POST /tasks  
- GET /tasks  
- PUT /tasks/{id}  
- DELETE /tasks/{id}  

---

## How to Run

### Prerequisites
- Java 17+
- Maven
- MySQL

### Steps

mvn clean install
mvn spring-boot:run


---

## Configuration
Update database details in:

application.properties


---

## Author
Upendar Manikyam
