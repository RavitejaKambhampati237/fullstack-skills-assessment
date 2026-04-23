# Full-Stack Skills Assessment

This is a small full-stack CRUD application for managing users and their notes.

## Overview

The goal of this project was to build a simple app that shows a clean connection between the frontend and backend. The application lets a user:

- create a user
- edit a user
- delete a user
- view all users in a table
- add and update a note for each user

I kept the project focused on the main CRUD flow instead of adding extra features, since the assignment was more about structure, maintainability, and clear design decisions.

## Tech Stack

### Frontend

- Angular 21
- TypeScript
- Standalone components
- Reactive Forms
- Angular HttpClient

### Backend

- Java 25
- Spring Boot 4
- Spring Web
- Spring Data JPA
- Spring Validation
- H2 embedded database

## Architecture

### Backend structure

The backend is split into a few simple layers:

- **controller**: handles the REST API endpoints
- **service**: contains the main business logic
- **repository**: handles database access through Spring Data JPA
- **entity**: database model
- **dto**: request and response objects
- **mapper**: converts between entity and DTO
- **exception**: central place for error handling

I separated these layers so the code is easier to read, maintain, and extend.

### Frontend structure

The frontend is organized like this:

- **core/models**: TypeScript interfaces
- **core/services**: API calls
- **features/users/pages**: main page container
- **features/users/components**: table, form, and UI pieces

I used a single-page CRUD flow with a table and form so the app stays simple and easy to test.

## Data Model

For this assignment, the note is stored directly on the user record.

Fields used:

- `id`
- `firstName`
- `lastName`
- `email`
- `note`
- `createdAt`
- `updatedAt`

### Tradeoff

I considered creating a separate `Note` entity, but for this assessment I kept note as a field on the user. That made the implementation smaller and easier to follow while still meeting the requirements.

## API Endpoints

- `GET /api/users` - get all users
- `GET /api/users/{id}` - get one user
- `POST /api/users` - create a user
- `PUT /api/users/{id}` - update a user
- `DELETE /api/users/{id}` - delete a user

## Running Locally

### Prerequisites

Please install these first:

- Node.js 22+ and npm
- Java 25
- Maven 3.9+

The assessment specifically requested Angular 21, Java 25, and Spring Boot 4, so I kept those versions in the project setup.

### 1. Run the backend

```bash
cd backend
mvn spring-boot:run
```

Backend base URL:

```text
http://localhost:8081
```

H2 console:

```text
http://localhost:8081/h2-console
```

H2 JDBC URL:

```text
jdbc:h2:mem:userdb
```

Username:

```text
sa
```

Password:

```text
password
```

### 2. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm start
```

Frontend URL:

```text
http://localhost:4200
```

## Design Decisions

- **H2 embedded database** was chosen to keep setup simple and eliminate external dependencies.
- **Standalone Angular components** were used to keep the frontend lightweight and aligned with modern Angular practices.
- **DTOs** are used so the API contract is not tightly coupled to JPA entities.
- **Global exception handling** provides consistent API error responses.
- **Single-page CRUD flow** keeps the UI easy to follow for a small-scope assignment.

## Limitations

- No authentication or authorization
- No pagination or filtering
- No automated tests included in this time-boxed version
- Notes are modeled as a single field rather than a separate aggregate

## Improvements with More Time

- Add backend unit and integration tests
- Add frontend component/service tests
- Add table filtering, sorting, and pagination
- Add optimistic UI updates and toast notifications
- Split notes into a separate entity if multiple notes per user are required
- Add Docker support for one-command local startup

## Sample Seed Data

The backend starts with a few sample users to make the UI easier to evaluate immediately.
