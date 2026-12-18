# Hospital Management System

## Overview
The Hospital Management System is an Enterprise Java Full Stack application developed using Spring Boot, Java, MySQL, HTML, CSS and JavaScript.

It helps administrators manage patient records, doctor information and hospital appointments through a web-based dashboard.

## Technologies Used
- Java 17
- Spring Boot
- Spring Data JPA and Hibernate
- Spring Security
- MySQL
- HTML5
- CSS3
- JavaScript
- Maven
- Springdoc OpenAPI (Swagger)

## Features
- Admin login and session-based authentication
- Dashboard with patient, doctor and appointment counts
- Add, view and delete patient records
- Add, view and delete doctor records
- Book, view and delete appointments
- MySQL database integration
- Global exception handling
- Swagger API documentation
- Responsive web interface

## Architecture

The application follows a layered architecture:

1. **Frontend:** HTML, CSS and JavaScript.
2. **Controller Layer:** Handles REST API requests.
3. **Service Layer:** Contains application business logic.
4. **Repository Layer:** Performs database operations using Spring Data JPA.
5. **Entity Layer:** Defines Patient, Doctor and Appointment database entities.
6. **Database:** MySQL stores application records.

## Project Structure

```text
hospital-management/
├── src/
│   ├── main/
│   │   ├── java/hospital_management/
│   │   │   ├── config/
│   │   │   ├── controller/
│   │   │   ├── entity/
│   │   │   ├── exception/
│   │   │   ├── repository/
│   │   │   └── service/
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html
│   │       │   ├── style.css
│   │       │   └── script.js
│   │       └── application.properties
├── pom.xml
└── README.md
```

## Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE hospital_db;
```

Configure the database URL, username and password in `application.properties`.

## Running the Application

1. Install Java 17 and MySQL.
2. Start the MySQL service.
3. Configure database credentials.
4. Open the project in a terminal.
5. Run:

```bash
./mvnw spring-boot:run
```

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

6. Open the application:

```text
http://localhost:8080/
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/patients | View patients |
| POST | /api/patients | Add patient |
| DELETE | /api/patients/{id} | Delete patient |
| GET | /api/doctors | View doctors |
| POST | /api/doctors | Add doctor |
| DELETE | /api/doctors/{id} | Delete doctor |
| GET | /api/appointments | View appointments |
| POST | /api/appointments | Book appointment |
| DELETE | /api/appointments/{id} | Delete appointment |

API endpoints require authentication.

## Swagger Documentation

Swagger UI is available at:

```text
http://localhost:8080/swagger-ui.html
```

## Exception Handling

Global exception handling is implemented using `@RestControllerAdvice` and `@ExceptionHandler`.

## Security

Spring Security provides administrator login and session-based authentication for protected API endpoints.

## Testing

The application was tested for:
- Application startup and MySQL connectivity
- Administrator login and logout
- Patient, doctor and appointment creation
- Retrieving stored records
- Deleting records
- Dashboard count updates
- Swagger API documentation

## Future Enhancements
- Role-based access control
- Patient-doctor relationship mapping
- Appointment update and cancellation
- Input validation and improved error responses
- Deployment to a cloud platform

## Author
Deepika

## Project
Hospital Management System – Enterprise Java Full Stack Capstone Project.
## Demo Video

[Watch Hospital Management System Demo](https://drive.google.com/file/d/1m11lWj6DHPcCEv9WULn0iIelSitUspUM/view?usp=sharing)