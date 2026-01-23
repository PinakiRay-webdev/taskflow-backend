# Taskflow - Microservices-Based Task Management Application

A comprehensive, scalable task management system built with a microservices architecture. Taskflow enables teams to manage projects, assign tasks, and receive real-time notifications through a distributed system design.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Microservices](#microservices)
- [Database Schema](#database-schema)
- [Message Queue](#message-queue)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

Taskflow is a distributed task management system designed using microservices architecture. It allows users to:

- **Register and authenticate** securely using JWT tokens
- **Create and manage projects** with team members
- **Create and organize tasks** within projects
- **Assign tasks** to team members
- **Track task status** (To Do, In Progress, Done)
- **Prioritize tasks** (Low, Medium, High)
- **Receive notifications** when assigned to tasks
- **Manage user sessions** with token blacklisting

---

## 🏗️ Architecture

Taskflow follows a **microservices architecture pattern** with the following components:

```
┌─────────────────────────────────────────────────────────┐
│                    Client Application                     │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
    ┌──────────────────────────────────────┐
    │        API Gateway (Port 8000)       │
    │   (Request Routing & Load Balancing) │
    └──────────────────────────────────────┘
            │         │         │         │
      ┌─────┴─┬──────┴──┬──────┴──┬──────┴────┐
      ▼       ▼         ▼         ▼           ▼
  [Auth]  [Project]  [Task]  [Notification] 
  :8001   :8002      :8003    :8004
      │       │         │         │
      │       │         └────┬────┘
      │       │              │
      ▼       ▼              ▼
    ┌─────────────────┐   ┌─────────────────┐
    │   MongoDB       │   │   RabbitMQ      │
    │   (3 Instances) │   │   CloudAMQP     │
    └─────────────────┘   └─────────────────┘
```

### Service Responsibilities

- **API Gateway**: Routes requests to appropriate microservices
- **Auth Service**: Handles user authentication, registration, and authorization
- **Project Service**: Manages projects and team members
- **Task Service**: Manages tasks, publishes events to message queue
- **Notification Service**: Consumes task events and sends notifications

---

## 💻 Tech Stack

| Category | Technology |
|----------|-----------|
| **Runtime** | Node.js |
| **Framework** | Express.js |
| **Database** | MongoDB |
| **Message Queue** | RabbitMQ (CloudAMQP) |
| **Authentication** | JWT (JSON Web Tokens) |
| **Password Hashing** | bcrypt |
| **ODM** | Mongoose |
| **Proxy** | express-http-proxy |
| **Environment** | dotenv |
| **Package Manager** | npm |

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v14 or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** (comes with Node.js)
- **MongoDB** v4.0 or higher ([Download](https://www.mongodb.com/try/download/community))
- **CloudAMQP** account ([Sign Up](https://www.cloudamqp.com/)) or local RabbitMQ instance
- **Git** for version control ([Download](https://git-scm.com/))

### Verification

```bash
node --version      # Should be v14 or higher
npm --version       # Should be v6 or higher
mongod --version    # Should be v4.0 or higher
```

---

## 📥 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd backend
```

### 2. Install Dependencies for All Services

```bash
# Auth Service
cd auth_service
npm install
cd ..

# Project Service
cd project_service
npm install
cd ..

# Task Service
cd task_service
npm install
cd ..

# Notification Service
cd notification_service
npm install
cd ..

# API Gateway
cd api_gateway
npm install
cd ..
```

### 3. Required Packages

Each service uses the following core packages:

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.x.x",
    "dotenv": "^16.x.x",
    "amqplib": "^0.10.x",
    "jwt": "^1.0.x",
    "bcrypt": "^5.x.x",
    "cookie-parser": "^1.4.x",
    "express-http-proxy": "^1.6.x"
  }
}
```

---

## 🔧 Environment Setup

### 1. Create `.env` Files

Create a `.env` file in each service directory with the following variables:

#### **auth_service/.env**
```env
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow_auth
JWT_SECRET=your_jwt_secret_key_here_min_32_chars
PORT=8001
NODE_ENV=development
```

#### **project_service/.env**
```env
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow_projectdb
PORT=8002
NODE_ENV=development
```

#### **task_service/.env**
```env
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow_task
AMQP_URL=amqp://user:password@hostname:port
PORT=8003
NODE_ENV=development
```

#### **notification_service/.env**
```env
AMQP_URL=amqp://user:password@hostname:port
PORT=8004
NODE_ENV=development
```

#### **api_gateway/.env**
```env
PORT=8000
NODE_ENV=development
AUTH_SERVICE_URL=http://localhost:8001
PROJECT_SERVICE_URL=http://localhost:8002
TASK_SERVICE_URL=http://localhost:8003
NOTIFICATION_SERVICE_URL=http://localhost:8004
```

### 2. MongoDB Setup

Ensure MongoDB is running on your local machine:

```bash
# On Windows (if installed as a service, it starts automatically)
# Or manually start MongoDB server:
mongod

# On macOS (using Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongodb
```

### 3. RabbitMQ/CloudAMQP Setup

**Option A: Using CloudAMQP (Recommended for Production)**

1. Create a free account at [CloudAMQP](https://www.cloudamqp.com/)
2. Create a new instance
3. Copy the AMQP URL and add to `.env` files

**Option B: Local RabbitMQ**

```bash
# On Windows
# Download from https://www.rabbitmq.com/download.html
# Or use Chocolatey:
choco install rabbitmq-server

# On macOS
brew install rabbitmq

# On Linux
sudo apt-get install rabbitmq-server
```

---

## 🚀 Running the Application

### Start All Services

Run each service in a separate terminal window:

```bash
# Terminal 1 - API Gateway
cd api_gateway
npm start

# Terminal 2 - Auth Service
cd auth_service
npm start

# Terminal 3 - Project Service
cd project_service
npm start

# Terminal 4 - Task Service
cd task_service
npm start

# Terminal 5 - Notification Service
cd notification_service
npm start
```

### Expected Output

```
The gateway is listenning on the port 8000
The auth server is listenning on the port 8001
The project server is listening on 8002
The task server is listenning on the port 8003
The notification server is listenning on port 8004
Notification Worker is waiting for messages...
```

### Verify Installation

Access the main gateway endpoint:

```bash
curl http://localhost:8000
# Response: "Welcome to the taskflow"
```

---

## 📡 API Endpoints

### Base URL
```
http://localhost:8000/api
```

### Authentication Service (`/api/auth`)

#### Register User
- **POST** `/api/auth/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- **Response:**
  ```json
  {
    "status": "success",
    "userResponse": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGc..."
  }
  ```

#### Login User
- **POST** `/api/auth/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- **Response:**
  ```json
  {
    "status": "success",
    "userResponse": { "..." },
    "token": "eyJhbGc..."
  }
  ```

#### View Profile
- **GET** `/api/auth/profile`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "status": "success",
    "profile": { "user_details" }
  }
  ```

#### Logout
- **GET** `/api/auth/logout`
- **Response:**
  ```json
  {
    "status": "success",
    "message": "successfully logged out"
  }
  ```

---

### Project Service (`/api/project`)

#### Create Project
- **POST** `/api/project/createproject`
- **Body:**
  ```json
  {
    "projectName": "Website Redesign",
    "ownerId": "user_id_here",
    "member": [
      { "userId": "team_member_id", "role": "member" }
    ]
  }
  ```
- **Response:**
  ```json
  {
    "status": "success",
    "newProject": { "project_details" }
  }
  ```

#### Get All Projects
- **GET** `/api/project/projects`
- **Response:**
  ```json
  {
    "status": "success",
    "projects": [ "array_of_projects" ]
  }
  ```

#### Update Project
- **PATCH** `/api/project/updateproject/:id`
- **Body:**
  ```json
  {
    "projectName": "Updated Name",
    "member": [ "updated_members" ]
  }
  ```

#### Delete Project
- **DELETE** `/api/project/deleteproject/:id`
- **Response:**
  ```json
  {
    "status": "success",
    "message": "Your project with id ... is deleted"
  }
  ```

---

### Task Service (`/api/task`)

#### Create Task
- **POST** `/api/task/createtask`
- **Body:**
  ```json
  {
    "title": "Design Homepage",
    "description": "Create wireframes and design comps",
    "status": "to do",
    "priority": "high",
    "projectId": "project_id_here",
    "assignedTo": "user_id_here"
  }
  ```
- **Response:**
  ```json
  {
    "status": "success",
    "newTask": { "task_details" }
  }
  ```

#### Get All Tasks
- **GET** `/api/task/displaytasks`
- **Response:**
  ```json
  {
    "status": "success",
    "tasks": [ "array_of_tasks" ]
  }
  ```

#### Update Task
- **PATCH** `/api/task/updatetask/:id`
- **Body:**
  ```json
  {
    "status": "in progress",
    "priority": "medium"
  }
  ```

#### Delete Task
- **DELETE** `/api/task/deletetask/:id`
- **Response:**
  ```json
  {
    "status": "success",
    "message": "Your task with id ... is deleted"
  }
  ```

---

## 🏢 Microservices

### 1. Auth Service (Port 8001)

**Location:** `auth_service/`

**Responsibilities:**
- User registration with password hashing
- User login with JWT token generation
- Token verification and validation
- User logout with token blacklisting
- User profile management

**Key Files:**
- `auth.controller.js` - Authentication logic
- `auth.model.js` - User schema
- `blacklist.model.js` - Token blacklist schema
- `protected.js` - Authentication middleware
- `auth.router.js` - Route definitions

**Database:** `taskflow_auth`

---

### 2. Project Service (Port 8002)

**Location:** `project_service/`

**Responsibilities:**
- Create and manage projects
- Add/remove team members
- Assign admin and member roles
- Update project information
- Delete projects

**Key Files:**
- `project.controller.js` - Project operations
- `project.model.js` - Project schema with members array
- `project.router.js` - Route definitions

**Database:** `taskflow_projectdb`

**Project Schema:**
```javascript
{
  projectName: String,          // Required: Project name
  ownerId: String,              // Required: Owner user ID
  member: [                      // Array of team members
    {
      userId: String,           // Member user ID
      role: String              // 'member' or 'admin'
    }
  ],
  createdAt: Timestamp,         // Auto-generated
  updatedAt: Timestamp          // Auto-generated
}
```

---

### 3. Task Service (Port 8003)

**Location:** `task_service/`

**Responsibilities:**
- Create tasks and assign to team members
- Update task status and priority
- Delete tasks
- Publish task events to message queue
- Retrieve all tasks

**Key Files:**
- `task.controller.js` - Task operations with queue publishing
- `task.model.js` - Task schema
- `task.router.js` - Route definitions
- `producer.js` - RabbitMQ message publisher

**Database:** `taskflow_task`

**Task Schema:**
```javascript
{
  title: String,                // Required: Task title
  description: String,          // Required: Task description
  status: String,               // Enum: 'to do', 'in progress', 'done'
  priority: String,             // Enum: 'low', 'medium', 'high'
  projectId: String,            // Required: Associated project ID
  assignedTo: String            // Required: Assigned user ID
}
```

---

### 4. Notification Service (Port 8004)

**Location:** `notification_service/`

**Responsibilities:**
- Listen for task assignment events
- Process notifications
- Log notification events
- Send alerts to assigned users

**Key Files:**
- `worker.js` - RabbitMQ message consumer
- `app.js` - Express app setup

**Message Queue:** Consumes from `task_notifications` queue

**Notification Event:**
```javascript
{
  taskId: String,               // Created task ID
  assignedTo: String,           // Assigned user ID
  title: String                 // Task title
}
```

---

### 5. API Gateway (Port 8000)

**Location:** `api_gateway/`

**Responsibilities:**
- Route requests to appropriate microservices
- Load balancing
- Single entry point for all client requests

**Route Mapping:**
```
/api/auth          → http://localhost:8001
/api/project       → http://localhost:8002
/api/task          → http://localhost:8003
/api/notification  → http://localhost:8004
```

---

## 🗄️ Database Schema

### Auth Service Database (`taskflow_auth`)

#### User Collection (AUTHDB)
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

#### Blacklist Collection (BLACKLISTDB)
```javascript
{
  _id: ObjectId,
  token: String,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

---

### Project Service Database (`taskflow_projectdb`)

#### Project Collection (PROJECTDB)
```javascript
{
  _id: ObjectId,
  projectName: String (required),
  ownerId: String (required),
  member: [
    {
      userId: String (required),
      role: String (enum: 'member', 'admin')
    }
  ],
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

---

### Task Service Database (`taskflow_task`)

#### Task Collection (TASKDB)
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  status: String (enum: 'to do', 'in progress', 'done', default: 'to do'),
  priority: String (enum: 'low', 'medium', 'high', default: 'medium'),
  projectId: String (required),
  assignedTo: String (required)
}
```

---

## 📨 Message Queue

### RabbitMQ Integration

The Task Service and Notification Service communicate asynchronously using RabbitMQ:

```
Task Service                    RabbitMQ            Notification Service
   │                              │                         │
   ├─ Task Created ──────────>  Queue: ────────────────>  │
   │  (sendToNotificationQueue)   task_notifications       │
   │                                                    Consumer
   │                                                    Process Event
   │                                                    Log Notification
   └────────────────────────────────────────────────────>  │
```

### Queue Configuration

- **Queue Name:** `task_notifications`
- **Durable:** `true` (persists after restart)
- **Persistent Messages:** `true` (survives broker restart)

### Message Format

```javascript
{
  taskId: "64a9f5b2c1d2e3f4g5h6i7j8",
  assignedTo: "user_id_here",
  title: "Design Homepage"
}
```

### Producer Implementation

```javascript
// task_service/utils/producer.js
export const sendToNotificationQueue = async (data) => {
  // Publishes task assignment events
  // Handles connection pooling and error recovery
}
```

### Consumer Implementation

```javascript
// notification_service/worker.js
export const startNotificationWorker = async () => {
  // Consumes messages from queue
  // Processes notifications
  // Acknowledges message processing
}
```

---

## 📁 Project Structure

```
backend/
├── readme.md
│
├── api_gateway/
│   ├── app.js                  # Express app with route proxying
│   ├── server.js               # Server startup
│   └── package.json
│
├── auth_service/
│   ├── app.js                  # Express app setup
│   ├── server.js               # Server startup
│   ├── package.json
│   ├── config/
│   │   └── db.config.js        # MongoDB connection
│   ├── controller/
│   │   └── auth.controller.js  # Auth logic (register, login, logout)
│   ├── middleware/
│   │   └── protected.js        # JWT verification middleware
│   ├── model/
│   │   ├── auth.model.js       # User schema
│   │   └── blacklist.model.js  # Token blacklist schema
│   └── router/
│       └── auth.router.js      # Route definitions
│
├── project_service/
│   ├── app.js                  # Express app setup
│   ├── server.js               # Server startup
│   ├── package.json
│   ├── config/
│   │   └── db.config.js        # MongoDB connection
│   ├── controller/
│   │   └── project.controller.js
│   ├── model/
│   │   └── project.model.js    # Project schema
│   └── router/
│       └── project.router.js
│
├── task_service/
│   ├── app.js                  # Express app setup
│   ├── server.js               # Server startup
│   ├── package.json
│   ├── config/
│   │   └── db.config.js        # MongoDB connection
│   ├── controller/
│   │   └── task.controller.js  # Task operations
│   ├── model/
│   │   └── task.model.js       # Task schema
│   ├── router/
│   │   └── task.router.js
│   └── utils/
│       └── producer.js         # RabbitMQ message producer
│
└── notification_service/
    ├── app.js                  # Express app setup
    ├── server.js               # Server startup
    ├── package.json
    ├── worker.js               # RabbitMQ message consumer
    └── router/
        (No routes - message queue consumer only)
```

---

## ⚙️ Configuration

### Service Ports

| Service | Port | URL |
|---------|------|-----|
| API Gateway | 8000 | http://localhost:8000 |
| Auth Service | 8001 | http://localhost:8001 |
| Project Service | 8002 | http://localhost:8002 |
| Task Service | 8003 | http://localhost:8003 |
| Notification Service | 8004 | http://localhost:8004 |

### MongoDB Databases

| Service | Database Name |
|---------|--------------|
| Auth Service | `taskflow_auth` |
| Project Service | `taskflow_projectdb` |
| Task Service | `taskflow_task` |

### Environment Variables Reference

```bash
# Database Configuration
MONGODB_URI=mongodb://127.0.0.1:27017/database_name

# JWT Configuration
JWT_SECRET=your_secure_secret_key_minimum_32_characters

# Message Queue Configuration
AMQP_URL=amqp://user:password@hostname:port/vhost

# Service Configuration
PORT=8000
NODE_ENV=development|production
```

---

## 🔐 Security Considerations

### Authentication & Authorization

1. **Password Security:**
   - Passwords are hashed using bcrypt with salt rounds of 10
   - Never store plain text passwords

2. **JWT Tokens:**
   - Tokens expire after 1 hour
   - Signed using a secret key (min 32 characters)
   - Transmitted via HTTP-only cookies or Authorization headers

3. **Token Blacklisting:**
   - On logout, tokens are added to blacklist collection
   - Protected routes verify token is not blacklisted
   - Prevents token reuse after logout

4. **Protected Middleware:**
   - Validates JWT signature
   - Checks token expiration
   - Verifies user exists
   - Confirms token not blacklisted

### Best Practices

- Keep `JWT_SECRET` and `AMQP_URL` in environment variables
- Use HTTPS in production
- Implement rate limiting on authentication endpoints
- Enable CORS appropriately
- Use environment-specific configurations

---

## 📝 Common Tasks

### Add a New Endpoint

1. Create a controller method in the service
2. Add route to router file
3. Test via API Gateway proxy

### Modify Database Schema

1. Update the Mongoose schema in model file
2. Handle data migration if needed
3. Update validation in controller

### Add Error Handling

```javascript
try {
  // Operation
} catch (error) {
  res.status(400).send({ status: "error", message: error.message });
}
```

### Monitor Messages in Queue

```bash
# Using RabbitMQ Management UI (if local)
# http://localhost:15672 (default credentials: guest/guest)

# Or monitor task_notifications queue for pending messages
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error

**Issue:** `Error: connect ECONNREFUSED 127.0.0.1:27017`

**Solution:**
```bash
# Ensure MongoDB is running
mongod

# On Windows, check service status
net start MongoDB
```

### RabbitMQ Connection Error

**Issue:** `Error: 105 NOT_ALLOWED`

**Solution:**
- Verify CloudAMQP credentials in `.env`
- Check firewall settings
- Ensure AMQP_URL format is correct: `amqp://user:password@host:port`

### JWT Token Verification Failed

**Issue:** `unauthorized` error on protected routes

**Solution:**
- Verify token is being sent in Authorization header or cookies
- Check JWT_SECRET matches across services
- Confirm token hasn't expired (1 hour validity)
- Ensure user hasn't been logged out (check blacklist)

### Port Already in Use

**Issue:** `Error: listen EADDRINUSE: address already in use :::8000`

**Solution:**
```bash
# Find and kill process using the port (Windows)
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Or change port in .env file
```

### Service Not Responding

**Issue:** `Cannot connect to service endpoint`

**Solution:**
1. Verify all services are running
2. Check firewall allows communication between services
3. Verify port numbers are correct
4. Check service logs for errors

### Messages Not Being Consumed

**Issue:** Tasks created but no notifications

**Solution:**
- Verify Notification Service is running
- Check AMQP_URL in both Task and Notification services match
- Monitor CloudAMQP console for queue messages
- Check service logs for connection errors

---

## 📚 Additional Resources

### Documentation
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [RabbitMQ Documentation](https://www.rabbitmq.com/documentation.html)
- [JWT Documentation](https://jwt.io/)
- [bcrypt Documentation](https://github.com/kelektiv/node.bcrypt.js)

### Related Links
- [CloudAMQP](https://www.cloudamqp.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

---

## 📄 License

This project is licensed under the MIT License. See LICENSE file for details.

---

## 👥 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow existing code style
- Add tests for new features
- Update documentation
- Use meaningful commit messages
- Test all endpoints before submitting PR

---

## ✅ Checklist Before Deployment

- [ ] All environment variables configured
- [ ] MongoDB databases created
- [ ] RabbitMQ instance accessible
- [ ] All services starting without errors
- [ ] JWT_SECRET is strong and unique
- [ ] AMQP_URL is valid and tested
- [ ] MongoDB connection strings verified
- [ ] All dependencies installed
- [ ] API endpoints tested
- [ ] Error handling working correctly
- [ ] Logs showing expected startup messages
- [ ] Notification queue receiving messages

---

## 📞 Support & Contact

For issues, questions, or suggestions:
- Review the [Troubleshooting](#troubleshooting) section
- Check service logs for detailed error messages
- Verify environment configuration
- Ensure all dependencies are correctly installed

---

**Last Updated:** January 2026

**Version:** 1.0.0

**Status:** Production Ready
