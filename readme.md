# Taskflow Backend

## Introduction

The Taskflow Backend is a robust, scalable API server designed to support task management applications. It provides endpoints for user authentication, project management, task operations, and collaboration features. Built with modern web development best practices, this backend ensures reliability, security, and flexibility for diverse client applications.

## Features

- User registration and authentication (JWT-based)
- Project creation, modification, and deletion
- Task lifecycle management (create, update, delete, assign)
- User roles and permissions within projects
- Real-time notifications and activity tracking
- RESTful API architecture
- Extensible configuration for various environments
- Comprehensive logging and error handling

## Requirements

- Node.js (version 14 or higher)
- npm (Node Package Manager)
- MongoDB (version 4 or higher)
- Environment variables for configuration (see Configuration section)

## Installation

Follow these steps to set up the Taskflow Backend on your local environment:

1. Clone the repository:
   ```bash
   git clone https://github.com/PinakiRay-webdev/taskflow-backend.git
   cd taskflow-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your environment variables. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your MongoDB URI, JWT secret, and other configuration values.

4. Start the development server:
   ```bash
   npm run dev
   ```
   For production, use:
   ```bash
   npm start
   ```

## Usage

Once running, the backend exposes a suite of RESTful endpoints for managing users, projects, and tasks. Interact with the API using tools such as Postman, cURL, or through a frontend application.

### Example: User Registration and Login

1. Register a new user via the registration endpoint.
2. Log in with your credentials to receive a JWT token.
3. Use the token to access protected endpoints.

### Project and Task Management

- Create new projects and invite collaborators.
- Add, update, assign, and delete tasks within projects.
- Receive updates via notifications or activity logs.

### API Endpoint Overview

Below is a high-level overview of the main API endpoints provided:

```mermaid
flowchart TD
    A[Client App] -->|POST /api/register| B[Auth Controller]
    A -->|POST /api/login| B
    B -->|Issues JWT| A
    A -->|GET /api/projects| C[Project Controller]
    A -->|POST /api/projects| C
    A -->|GET /api/tasks| D[Task Controller]
    A -->|POST /api/tasks| D
    D -->|Assigns Tasks| E[User]
    D -->|Updates| F[Activity Log]
```

### API Reference

These examples describe the core APIs in a brief and practical format. Adjust payloads and headers to match your environment and authentication setup.

#### POST /api/register

```api
{
  "title": "Register User",
  "description": "Create a new user account.",
  "method": "POST",
  "baseUrl": "http://localhost:3000",
  "endpoint": "/api/register",
  "headers": [
    {
      "key": "Content-Type",
      "value": "application/json",
      "required": true"
    }
  ],
  "queryParams": [],
  "pathParams": [],
  "bodyType": "json",
  "requestBody": "{\n  \"name\": \"John Doe\",\n  \"email\": \"john@example.com\",\n  \"password\": \"StrongPassword123\"\n}",
  "formData": [],
  "responses": {
    "201": {
      "description": "User created successfully",
      "body": "{\n  \"data\": {\n    \"id\": \"64f0c9f2c1a2\",\n    \"name\": \"John Doe\",\n    \"email\": \"john@example.com\"\n  }\n}"
    },
    "400": {
      "description": "Validation error or email already in use",
      "body": "{\n  \"error\": {\n    \"message\": \"Email already registered\"\n  }\n}"
    }
  }
}
```

#### POST /api/login

```api
{
  "title": "Login User",
  "description": "Authenticate a user and return a JWT token.",
  "method": "POST",
  "baseUrl": "http://localhost:3000",
  "endpoint": "/api/login",
  "headers": [
    {
      "key": "Content-Type",
      "value": "application/json",
      "required": true
    }
  ],
  "queryParams": [],
  "pathParams": [],
  "bodyType": "json",
  "requestBody": "{\n  \"email\": \"john@example.com\",\n  \"password\": \"StrongPassword123\"\n}",
  "formData": [],
  "responses": {
    "200": {
      "description": "Login successful",
      "body": "{\n  \"data\": {\n    \"token\": \"<jwt-token>\",\n    \"user\": {\n      \"id\": \"64f0c9f2c1a2\",\n      \"name\": \"John Doe\",\n      \"email\": \"john@example.com\"\n    }\n  }\n}"
    },
    "401": {
      "description": "Invalid credentials",
      "body": "{\n  \"error\": {\n    \"message\": \"Invalid email or password\"\n  }\n}"
    }
  }
}
```

#### GET /api/projects

```api
{
  "title": "List Projects",
  "description": "Retrieve all projects for the authenticated user.",
  "method": "GET",
  "baseUrl": "http://localhost:3000",
  "endpoint": "/api/projects",
  "headers": [
    {
      "key": "Authorization",
      "value": "Bearer <token>",
      "required": true
    }
  ],
  "queryParams": [
    {
      "key": "page",
      "value": "Page number for pagination",
      "required": false
    }
  ],
  "pathParams": [],
  "bodyType": "none",
  "requestBody": "",
  "formData": [],
  "responses": {
    "200": {
      "description": "Projects fetched successfully",
      "body": "{\n  \"data\": [\n    {\n      \"id\": \"p1\",\n      \"name\": \"Sample Project\",\n      \"description\": \"Demo project\",\n      \"ownerId\": \"64f0c9f2c1a2\"\n    }\n  ]\n}"
    },
    "401": {
      "description": "Missing or invalid token",
      "body": "{\n  \"error\": {\n    \"message\": \"Unauthorized\"\n  }\n}"
    }
  }
}
```

#### POST /api/projects

```api
{
  "title": "Create Project",
  "description": "Create a new project for the authenticated user.",
  "method": "POST",
  "baseUrl": "http://localhost:3000",
  "endpoint": "/api/projects",
  "headers": [
    {
      "key": "Authorization",
      "value": "Bearer <token>",
      "required": true
    },
    {
      "key": "Content-Type",
      "value": "application/json",
      "required": true
    }
  ],
  "queryParams": [],
  "pathParams": [],
  "bodyType": "json",
  "requestBody": "{\n  \"name\": \"New Project\",\n  \"description\": \"Project description\"\n}",
  "formData": [],
  "responses": {
    "201": {
      "description": "Project created successfully",
      "body": "{\n  \"data\": {\n    \"id\": \"p2\",\n    \"name\": \"New Project\",\n    \"description\": \"Project description\",\n    \"ownerId\": \"64f0c9f2c1a2\"\n  }\n}"
    },
    "400": {
      "description": "Validation error",
      "body": "{\n  \"error\": {\n    \"message\": \"Name is required\"\n  }\n}"
    }
  }
}
```

#### GET /api/tasks

```api
{
  "title": "List Tasks",
  "description": "Retrieve tasks for the authenticated user or for a specific project.",
  "method": "GET",
  "baseUrl": "http://localhost:3000",
  "endpoint": "/api/tasks",
  "headers": [
    {
      "key": "Authorization",
      "value": "Bearer <token>",
      "required": true
    }
  ],
  "queryParams": [
    {
      "key": "projectId",
      "value": "Filter tasks by project identifier",
      "required": false
    }
  ],
  "pathParams": [],
  "bodyType": "none",
  "requestBody": "",
  "formData": [],
  "responses": {
    "200": {
      "description": "Tasks fetched successfully",
      "body": "{\n  \"data\": [\n    {\n      \"id\": \"t1\",\n      \"title\": \"First task\",\n      \"status\": \"open\",\n      \"projectId\": \"p1\"\n    }\n  ]\n}"
    },
    "401": {
      "description": "Missing or invalid token",
      "body": "{\n  \"error\": {\n    \"message\": \"Unauthorized\"\n  }\n}"
    }
  }
}
```

#### POST /api/tasks

```api
{
  "title": "Create Task",
  "description": "Create a new task within a project.",
  "method": "POST",
  "baseUrl": "http://localhost:3000",
  "endpoint": "/api/tasks",
  "headers": [
    {
      "key": "Authorization",
      "value": "Bearer <token>",
      "required": true
    },
    {
      "key": "Content-Type",
      "value": "application/json",
      "required": true
    }
  ],
  "queryParams": [],
  "pathParams": [],
  "bodyType": "json",
  "requestBody": "{\n  \"title\": \"New task\",\n  \"description\": \"Task details\",\n  \"projectId\": \"p1\",\n  \"assigneeId\": \"64f0c9f2c1a2\"\n}",
  "formData": [],
  "responses": {
    "201": {
      "description": "Task created successfully",
      "body": "{\n  \"data\": {\n    \"id\": \"t2\",\n    \"title\": \"New task\",\n    \"description\": \"Task details\",\n    \"status\": \"open\",\n    \"projectId\": \"p1\"\n  }\n}"
    },
    "400": {
      "description": "Validation error",
      "body": "{\n  \"error\": {\n    \"message\": \"ProjectId is required\"\n  }\n}"
    }
  }
}
```

## Configuration

The application configuration is managed via environment variables defined in the `.env` file. Key configuration options include:

- `PORT`: The port number for the server (default: 3000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for signing JWT tokens
- `NODE_ENV`: Application environment (development, production, etc.)
- `LOG_LEVEL`: Logging verbosity

Adjust these values to suit your environment. Sensitive information should never be committed to version control.

---

For detailed API documentation, please refer to the in-code comments or use an API documentation tool like Swagger or Postman with the provided endpoints. For further customization or development guidelines, review the codebase structure and contribution guidelines in the repository.