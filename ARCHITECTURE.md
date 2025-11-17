# 🏗️ Application Architecture & Data Flow

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER (React)                    │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│  │   Login Page     │  │  Signup Page     │  │  Todo List Page  │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘
│            │                    │                      │
│            └────────┬───────────┴───────────┬──────────┘
│                     │                       │
│              ┌──────▼───────────────────────▼──────┐
│              │   Auth Context (State Manager)      │
│              │  - User data                        │
│              │  - Token management                 │
│              │  - Auth functions                   │
│              └──────┬───────────────────────────────┘
│                     │
└─────────────────────┼────────────────────────────────────────────┘
                      │ HTTP Requests
                      │ (JSON + JWT Token)
                      │
┌─────────────────────▼────────────────────────────────────────────┐
│                    SERVER LAYER (Express)                        │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  API Routes                                                  ││
│  │  ├─ POST   /api/auth/signup   - Register user              ││
│  │  ├─ POST   /api/auth/login    - Login user                 ││
│  │  ├─ GET    /api/auth/profile  - Get user profile           ││
│  │  ├─ GET    /api/todos         - Get all user todos         ││
│  │  ├─ POST   /api/todos         - Create todo                ││
│  │  ├─ PUT    /api/todos/:id     - Update todo                ││
│  │  ├─ DELETE /api/todos/:id     - Delete todo                ││
│  │  └─ PATCH  /api/todos/:id/toggle - Toggle completion      ││
│  └──────────────────────────────────────────────────────────────┘│
│            │                    │
│  ┌─────────▼────────┐  ┌────────▼──────────────┐
│  │  Controllers     │  │  Middleware          │
│  │                  │  │  ├─ JWT Auth         │
│  │  authController  │  │  │                   │
│  │  todoController  │  └─ CORS Handler       │
│  └─────────┬────────┘                         │
│            │                                   │
└────────────┼─────────────────────────────────┘
             │
┌────────────▼─────────────────────────────────────────────────────┐
│                    DATABASE LAYER (MongoDB)                      │
│  ┌──────────────────────────┐  ┌──────────────────────────────┐  │
│  │  Users Collection        │  │  Todos Collection            │  │
│  │                          │  │                              │  │
│  │  {                       │  │  {                           │  │
│  │    _id: ObjectId         │  │    _id: ObjectId             │  │
│  │    username: String      │  │    userId: ObjectId → Users  │  │
│  │    email: String         │  │    title: String             │  │
│  │    password: Hashed      │  │    description: String       │  │
│  │    mobileNumber: String  │  │    completed: Boolean        │  │
│  │    dob: Date             │  │    priority: String          │  │
│  │    createdAt: Date       │  │    dueDate: Date             │  │
│  │    updatedAt: Date       │  │    createdAt: Date           │  │
│  │  }                       │  │    updatedAt: Date           │  │
│  │                          │  │  }                           │  │
│  │  Indexes:                │  │  Indexes:                    │  │
│  │  - Unique(email)         │  │  - Regular(userId)           │  │
│  │  - Unique(username)      │  │  - Compound(userId, completed)
│  └──────────────────────────┘  └──────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                       SIGNUP FLOW                               │
│                                                                 │
│  1. User fills form (username, email, password, mobile, dob)   │
│                          │                                      │
│                          ▼                                      │
│  2. Client-side validation                                     │
│     - Email format ✓                                           │
│     - Password match ✓                                         │
│     - Mobile format ✓                                          │
│     - Age >= 13 ✓                                              │
│                          │                                      │
│                          ▼                                      │
│  3. POST /api/auth/signup                                      │
│     Headers: Content-Type: application/json                    │
│     Body: { username, email, password, mobileNumber, dob }     │
│                          │                                      │
│                          ▼                                      │
│  4. Server-side validation (same checks)                       │
│                          │                                      │
│                          ▼                                      │
│  5. Check duplicate email/username                             │
│                          │                                      │
│                          ▼                                      │
│  6. Hash password with bcryptjs (salt rounds: 10)              │
│                          │                                      │
│                          ▼                                      │
│  7. Save to MongoDB (users collection)                         │
│                          │                                      │
│                          ▼                                      │
│  8. Generate JWT token (7-day expiry)                          │
│     Payload: { userId, email }                                 │
│                          │                                      │
│                          ▼                                      │
│  9. Return: { token, user }                                    │
│                          │                                      │
│                          ▼                                      │
│  10. Client stores token in localStorage                       │
│                          │                                      │
│                          ▼                                      │
│  11. Redirect to /todos page                                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                       LOGIN FLOW                                │
│                                                                 │
│  1. User enters email and password                             │
│                          │                                      │
│                          ▼                                      │
│  2. Client-side validation                                     │
│     - Email format ✓                                           │
│     - Password required ✓                                      │
│                          │                                      │
│                          ▼                                      │
│  3. POST /api/auth/login                                       │
│     Body: { email, password }                                  │
│                          │                                      │
│                          ▼                                      │
│  4. Find user by email in MongoDB                              │
│                          │                                      │
│                          ▼                                      │
│  5. Compare password with hash (bcryptjs)                      │
│                          │                                      │
│                          ▼                                      │
│  6. If match: Generate JWT token                               │
│     Payload: { userId, email }                                 │
│                          │                                      │
│                          ▼                                      │
│  7. Return: { token, user }                                    │
│                          │                                      │
│                          ▼                                      │
│  8. Client stores token in localStorage                        │
│                          │                                      │
│                          ▼                                      │
│  9. Add Authorization header for future requests               │
│     Format: "Bearer <token>"                                   │
│                          │                                      │
│                          ▼                                      │
│  10. Redirect to /todos page                                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Todo Management Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    CREATE TODO FLOW                             │
│                                                                 │
│  1. User fills todo form (title, description, priority, date)  │
│                          │                                      │
│                          ▼                                      │
│  2. Client-side validation                                     │
│     - Title required ✓                                         │
│                          │                                      │
│                          ▼                                      │
│  3. POST /api/todos                                            │
│     Headers: Authorization: Bearer <token>                     │
│     Body: { title, description, priority, dueDate }            │
│                          │                                      │
│                          ▼                                      │
│  4. Server validates JWT token                                 │
│     - Check token exists                                       │
│     - Verify signature                                         │
│     - Extract userId                                           │
│                          │                                      │
│                          ▼                                      │
│  5. Server-side validation                                     │
│     - Title required ✓                                         │
│     - Priority valid ✓                                         │
│                          │                                      │
│                          ▼                                      │
│  6. Create todo object with userId link                        │
│     { userId, title, description, priority, dueDate,          │
│       completed: false, createdAt, updatedAt }                │
│                          │                                      │
│                          ▼                                      │
│  7. Save to MongoDB (todos collection)                         │
│                          │                                      │
│                          ▼                                      │
│  8. Return created todo with _id                               │
│                          │                                      │
│                          ▼                                      │
│  9. Client displays new todo in list                           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    READ TODOS FLOW                              │
│                                                                 │
│  1. Component mounts or user navigates to /todos               │
│                          │                                      │
│                          ▼                                      │
│  2. Check authentication (token in localStorage)               │
│                          │                                      │
│                          ▼                                      │
│  3. GET /api/todos                                             │
│     Headers: Authorization: Bearer <token>                     │
│                          │                                      │
│                          ▼                                      │
│  4. Server validates token → extracts userId                   │
│                          │                                      │
│                          ▼                                      │
│  5. Query MongoDB: find todos where userId = current user      │
│     db.todos.find({ userId: ObjectId(...) })                   │
│                          │                                      │
│                          ▼                                      │
│  6. Sort by creation date (newest first)                       │
│                          │                                      │
│                          ▼                                      │
│  7. Return array of todos                                      │
│                          │                                      │
│                          ▼                                      │
│  8. Client displays todos list                                 │
│                          │                                      │
│                          ▼                                      │
│  9. User can see all their todos                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    UPDATE TODO FLOW                             │
│                                                                 │
│  1. User clicks edit button on todo                            │
│                          │                                      │
│                          ▼                                      │
│  2. Form fills with current todo data                          │
│                          │                                      │
│                          ▼                                      │
│  3. User makes changes and submits                             │
│                          │                                      │
│                          ▼                                      │
│  4. Client-side validation                                     │
│                          │                                      │
│                          ▼                                      │
│  5. PUT /api/todos/:id                                         │
│     Headers: Authorization: Bearer <token>                     │
│     Body: { title, description, priority, dueDate }            │
│                          │                                      │
│                          ▼                                      │
│  6. Server validates token and finds todo by ID                │
│                          │                                      │
│                          ▼                                      │
│  7. Verify ownership (todo.userId == decoded.userId)           │
│                          │                                      │
│                          ▼                                      │
│  8. Update fields and set updatedAt = now                      │
│                          │                                      │
│                          ▼                                      │
│  9. Save updated todo                                          │
│                          │                                      │
│                          ▼                                      │
│  10. Return updated todo                                       │
│                          │                                      │
│                          ▼                                      │
│  11. Client updates todo in list                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    DELETE TODO FLOW                             │
│                                                                 │
│  1. User clicks delete button                                  │
│                          │                                      │
│                          ▼                                      │
│  2. Show confirmation dialog                                   │
│                          │                                      │
│                          ▼                                      │
│  3. If confirmed: DELETE /api/todos/:id                        │
│     Headers: Authorization: Bearer <token>                     │
│                          │                                      │
│                          ▼                                      │
│  4. Server validates token and finds todo                      │
│                          │                                      │
│                          ▼                                      │
│  5. Verify ownership                                           │
│                          │                                      │
│                          ▼                                      │
│  6. Delete todo from MongoDB                                   │
│                          │                                      │
│                          ▼                                      │
│  7. Return success message                                     │
│                          │                                      │
│                          ▼                                      │
│  8. Client removes todo from list                              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
App.js (Router Setup)
│
├── BrowserRouter
│   │
│   ├── Route: /login → Login.jsx
│   │   │
│   │   └── Uses: authContext.login()
│   │
│   ├── Route: /signup → Signup.jsx
│   │   │
│   │   └── Uses: authContext.signup()
│   │
│   └── Route: /todos → TodoList.jsx
│       │
│       ├── Uses: authContext.logout()
│       ├── Uses: authContext.user
│       ├── Uses: authContext.token
│       │
│       └── Components:
│           ├── Header (user info + logout)
│           ├── TodoForm (create/edit)
│           ├── FilterBar (priority filter)
│           └── TodosList
│               └── TodoCard (individual todo)

AuthProvider (Context)
│
├── State:
│   ├── user: { id, username, email }
│   ├── token: string
│   ├── loading: boolean
│   ├── error: string
│   ├── isAuthenticated: boolean
│   │
│   └── Methods:
│       ├── signup(data)
│       ├── login(email, password)
│       └── logout()
```

---

## Data Relationships

```
MongoDB Database: todolistDB
│
├── users Collection
│   │
│   └── Document: {
│       _id: ObjectId("user123"),
│       username: "john_doe",
│       email: "john@example.com",
│       password: "$2a$10$...",
│       mobileNumber: "9876543210",
│       dob: ISODate("1995-05-15"),
│       createdAt: ISODate("2025-11-14"),
│       updatedAt: ISODate("2025-11-14")
│   }
│
└── todos Collection
    │
    ├── Document 1: {
    │   _id: ObjectId("todo1"),
    │   userId: ObjectId("user123") → links to users._id
    │   title: "Learn React",
    │   priority: "high",
    │   completed: false
    │}
    │
    ├── Document 2: {
    │   _id: ObjectId("todo2"),
    │   userId: ObjectId("user123") → links to users._id
    │   title: "Build App",
    │   priority: "medium",
    │   completed: false
    │}
    │
    └── ... more todos for this user

One User → Many Todos (One-to-Many Relationship)
```

---

## Security Architecture

```
Client Request
│
├─ HTTP/HTTPS (TLS)
│  │
│  └─ JSON Payload
│     │
│     └─ Include JWT Token in Header
│        (Authorization: Bearer <token>)
│
Server Receives Request
│
├─ 1. CORS Check
│  │  └─ Verify origin allowed
│
├─ 2. JWT Validation
│  │  ├─ Extract token from header
│  │  ├─ Verify signature (using JWT_SECRET)
│  │  ├─ Check expiration (7 days)
│  │  └─ Extract userId
│
├─ 3. Input Validation
│  │  ├─ Check required fields
│  │  ├─ Validate formats (email, phone, etc.)
│  │  └─ Sanitize inputs
│
├─ 4. Authorization Check
│  │  ├─ Verify user owns the resource
│  │  └─ Compare userId in token with resource ownership
│
├─ 5. Database Operation
│  │  ├─ Query MongoDB
│  │  ├─ Apply business logic
│  │  └─ Save/Update/Delete data
│
└─ 6. Response
   ├─ Return JSON response
   ├─ Include new token if needed
   └─ Send secure headers
```

---

## Deployment Architecture (Future)

```
┌─────────────────────────────────────────────────────────┐
│                   PRODUCTION SETUP                      │
│                                                         │
│  ┌──────────────────────────────────────────────────┐   │
│  │  Client (Browser)                               │   │
│  │  ├─ Vercel/Netlify (Frontend)                   │   │
│  │  └─ https://yourapp.com                         │   │
│  └──────────────────────────────────────────────────┘   │
│         │                                               │
│         │ HTTPS                                         │
│         ▼                                               │
│  ┌──────────────────────────────────────────────────┐   │
│  │  API Server (Backend)                           │   │
│  │  ├─ Heroku/Railway/Render                       │   │
│  │  ├─ Node.js + Express                           │   │
│  │  └─ https://api.yourapp.com                     │   │
│  └──────────────────────────────────────────────────┘   │
│         │                                               │
│         │ MongoDB Atlas Connection                      │
│         ▼                                               │
│  ┌──────────────────────────────────────────────────┐   │
│  │  Database                                        │   │
│  │  ├─ MongoDB Atlas (Cloud)                       │   │
│  │  ├─ TLS/SSL Encryption                          │   │
│  │  ├─ Automatic Backups                           │   │
│  │  └─ High Availability                           │   │
│  └──────────────────────────────────────────────────┘   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Request/Response Cycle

```
EXAMPLE: Creating a Todo

REQUEST (Client → Server)
├─ Method: POST
├─ URL: http://localhost:5000/api/todos
├─ Headers: {
│  "Content-Type": "application/json",
│  "Authorization": "Bearer eyJhbGc..."
│}
└─ Body: {
   "title": "Learn MongoDB",
   "description": "Study MongoDB aggregation",
   "priority": "high",
   "dueDate": "2025-11-20"
}

RESPONSE (Server → Client)
├─ Status: 201 (Created)
├─ Headers: {
│  "Content-Type": "application/json"
│}
└─ Body: {
   "success": true,
   "message": "Todo created successfully",
   "todo": {
     "_id": "507f1f77bcf86cd799439012",
     "userId": "507f1f77bcf86cd799439011",
     "title": "Learn MongoDB",
     "description": "Study MongoDB aggregation",
     "priority": "high",
     "dueDate": "2025-11-20T00:00:00Z",
     "completed": false,
     "createdAt": "2025-11-14T10:35:00Z",
     "updatedAt": "2025-11-14T10:35:00Z"
   }
}

CLIENT UPDATE
└─ Add todo to state
   └─ Re-render TodosList component
      └─ Display new todo in UI
```

---

## Error Handling Flow

```
Error Occurs
│
├─ Client-Side Validation Error
│  ├─ Show error popup to user
│  ├─ Highlight form field
│  └─ Don't send request to server
│
├─ Network Error
│  ├─ Catch error in try-catch
│  ├─ Set error message in context
│  ├─ Display error to user
│  └─ Retry option
│
├─ Server Validation Error (4xx)
│  ├─ Extract error message from response
│  ├─ Display to user (e.g., "Email already exists")
│  └─ Don't update state
│
└─ Server Error (5xx)
   ├─ Log error for debugging
   ├─ Display generic error message
   └─ Retry option
```

---

## Performance Optimization Points

```
Frontend Optimization:
├─ Lazy load components (React.lazy)
├─ Memoize components (React.memo)
├─ Debounce search/filter
├─ Cache API responses
└─ Minimize re-renders

Backend Optimization:
├─ Database indexes on frequently queried fields
├─ Pagination for large datasets
├─ Caching layer (Redis)
├─ Query optimization
└─ Connection pooling

Database Optimization:
├─ Indexes on userId, email, completed
├─ Compound indexes for common queries
├─ Proper schema design
└─ Regular maintenance
```

---

This architecture provides a scalable, secure, and maintainable foundation for the Todo List Application!
