# Backend Implementation Guidelines

This document serves as the single source of truth for the backend technical implementation, architecture, and coding standards for our Spring Boot 3.4.x application.

## 1. Tech Stack & Environment

| Component       | Technology       | Version / Note                  |
| --------------- | ---------------- | ------------------------------- |
| **Framework**   | Spring Boot      | 3.4.x                           |
| **Language**    | Java             | **JDK 21 LTS**                  |
| **Build Tool**  | Gradle           | Kotlin DSL (`build.gradle.kts`) |
| **Persistence** | Spring Data JPA  | Hibernate, Jakarta Persistence  |
| **Database**    | PostgreSQL       | Latest stable                   |
| **Security**    | Spring Security  | Stateless, **JWT** based        |
| **Testing**     | JUnit 5, Mockito |                                 |

---

## 2. Architecture & Directory Structure

We follow a strict **Layered Architecture** to separate concerns:

```text
src/main/java/com/example/demo
├── config/           # Global Configurations (Bean definitions, Security, CORS)
├── controller/       # Presentation Layer (REST Controllers)
├── service/          # Business Logic Layer (Transactional boundaries)
├── repository/       # Data Access Layer (Spring Data JPA Repositories)
├── domain/           # JPA Entities (Jakarta Persistence)
├── dto/              # Data Transfer Objects (Request/Response models)
├── common/           # Shared Utilities, Global Exception Handlers, Wrappers
│   ├── exception/    # Custom Exceptions & Global Handling
│   └── response/     # Unified API Response Wrappers
└── util/             # Static Helper Classes
```

### Layer Responsibilities

1.  **Controller**: Handles HTTP requests, validates input (`@Valid`), maps to DTOs, and delegates to Service. **No business logic here.**
2.  **Service**: Contains business logic, manages transactions (`@Transactional`), and orchestrates Repositories.
3.  **Repository**: Interface for database interaction.
4.  **Domain (Entity)**: Represents the database schema. **Never expose Entities directly in APIs.**

---

## 3. Coding Standards & Best Practices

### Modern Java (JDK 21)

- **Records for DTOs**: ALL Data Transfer Objects (Request/Response) **MUST** be implemented as `record`.
  - See example: [HelloResponse.java](src/main/java/com/example/demo/dto/HelloResponse.java)
  ```java
  public record HelloResponse(String message, String timestamp) {}
  ```
- **Immutable by Default**: Prefer usage of `final`, `List.of()`, and immutable collections.
- **Stream API**: Use Streams and standard functional interfaces for collection processing.
- **Optional**: Use `Optional<T>` locally for return values that might be missing. Avoid `null` checks where possible.

### Lombok & Annotations

- **Boilerplate reduction**: Use `@Getter`, `@RequiredArgsConstructor` (for Constructor Injection).
- **Avoid `@Data` on Entities**: It generates `equals/hashCode` that can cause severe performance issues with JPA lazy loading. Use `@Getter` and `@Setter` specifically.

---

## 4. RESTful API Ruleset

All APIs must adhere to the following REST principles to ensure consistency and predictability.

### URI Naming Conventions

1.  **Kebab-case**: URIs should use lowercase letters and hyphens (e.g., `/api/user-profiles`).
2.  **Nouns (Resources)**: Use nouns, NOT verbs (e.g., `GET /users` instead of `GET /getUsers`).
3.  **Pluralization**: Collection resources should use plural nouns (e.g., `/users`, `/orders`).
4.  **Hierarchy**: Represent relationships via path nesting where appropriate (e.g., `/users/{id}/orders`).

### HTTP Methods

| Method     | Purpose                           | Idempotent | Body |
| ---------- | --------------------------------- | ---------- | ---- |
| **GET**    | Retrieve a resource or collection | Yes        | No   |
| **POST**   | Create a new resource             | No         | Yes  |
| **PUT**    | Replace a resource completely     | Yes        | Yes  |
| **PATCH**  | Partial update of a resource      | No         | Yes  |
| **DELETE** | Remove a resource                 | Yes        | No   |

### Status Codes

- `200 OK`: Successful generic request.
- `201 Created`: Successful creation (return `Location` header if possible).
- `204 No Content`: Successful request with no body to return (often for DELETE).
- `400 Bad Request`: Validation failure or invalid input.
- `401 Unauthorized`: Missing or invalid authentication token.
- `403 Forbidden`: Authenticated but lacks permission.
- `404 Not Found`: Resource does not exist.
- `500 Internal Server Error`: Unhandled server exception.

---

## 5. API Response & Error Handling

### Unified Response Wrapper

All API endpoints must return data wrapped in a standardized envelope. Do **not** return raw lists or objects.

- See implementation: [ApiResponse.java](src/main/java/com/example/demo/common/response/ApiResponse.java)
- See usage: [HelloController.java](src/main/java/com/example/demo/controller/HelloController.java)

**Format:**

```json
{
  "success": true,
  "data": { ... },     // The actual payload (DTO)
  "error": null,       // Null on success
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### Global Exception Handling

- Use `@RestControllerAdvice` to catch exceptions globally.
- See implementation: [GlobalExceptionHandler.java](src/main/java/com/example/demo/common/exception/GlobalExceptionHandler.java)
- Never leak stack traces to the client in Production.
- **DTO Validation Errors** (`MethodArgumentNotValidException`) must be formatted to show which fields failed.

---

## 6. Security (JWT)

1.  **Stateless**: The server must not store session state.
2.  **Authorization Header**: Clients must send the JWT in the `Authorization` header with the Bearer schema:
    `Authorization: Bearer <token>`
3.  **Endpoints**:
    - Public: `/api/auth/login`, `/api/auth/signup`
    - Protected: All other `/api/**` endpoints default to requiring authentication.

---

## 7. Development Workflow

Strictly follow this order when implementing a new feature:

1.  **Define Domain**: Create/Update the JPA Entity in `domain/**`.
2.  **Define DTOs**: Create `record` request/response objects in `dto/**`.
3.  **Repository**: Create the interface extending `JpaRepository`.
4.  **Service**: Implement business logic using the repository. Return DTOs, not Entities.
5.  **Controller**: define the endpoint, strictly typed with the Request/Response DTOs.
6.  **Test**: Write a Unit Test (Service) or Integration Test (Controller) to verify.
