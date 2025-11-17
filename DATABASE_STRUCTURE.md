# MongoDB Database Structure for Todo List Application

## Database Name: `todolistDB`

---

## Collection 1: `users`

This collection stores user account information for signup and login.

### Schema Structure:

```json
{
  "_id": ObjectId,
  "username": String (unique, required, min 3 chars),
  "email": String (unique, required, valid email format),
  "password": String (required, min 6 chars, hashed with bcrypt),
  "mobileNumber": String (required, 10 digits, format: /^[0-9]{10}$/),
  "dob": Date (required, must be at least 13 years old),
  "createdAt": Date (default: current date),
  "updatedAt": Date (default: current date)
}
```

### Field Descriptions:

| Field        | Type     | Required | Constraints                 | Notes                      |
| ------------ | -------- | -------- | --------------------------- | -------------------------- |
| \_id         | ObjectId | Auto     | -                           | MongoDB auto-generated ID  |
| username     | String   | Yes      | Unique, Min 3 chars, Max 50 | User's chosen username     |
| email        | String   | Yes      | Unique, Valid email         | User's email for login     |
| password     | String   | Yes      | Min 6 chars, Hashed         | Stored as bcrypt hash      |
| mobileNumber | String   | Yes      | Exactly 10 digits           | Indian phone number format |
| dob          | Date     | Yes      | Age >= 13 years             | Date of birth              |
| createdAt    | Date     | Auto     | -                           | Account creation timestamp |
| updatedAt    | Date     | Auto     | -                           | Last update timestamp      |

### Sample Document:

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "username": "john_doe",
  "email": "john@example.com",
  "password": "$2a$10$NXY.JmNsn7Gq1r9w8N..H.NxKgL2V1z6L0mQ5pZ3K2H1C0D5R4",
  "mobileNumber": "9876543210",
  "dob": ISODate("1995-05-15T00:00:00Z"),
  "createdAt": ISODate("2025-11-14T10:30:00Z"),
  "updatedAt": ISODate("2025-11-14T10:30:00Z")
}
```

---

## Collection 2: `todos`

This collection stores todo items for each user.

### Schema Structure:

```json
{
  "_id": ObjectId,
  "userId": ObjectId (reference to users._id, required),
  "title": String (required, trim, max 200 chars),
  "description": String (optional, trim, max 1000 chars),
  "completed": Boolean (default: false),
  "priority": String (enum: ['low', 'medium', 'high'], default: 'medium'),
  "dueDate": Date (optional),
  "createdAt": Date (default: current date),
  "updatedAt": Date (default: current date)
}
```

### Field Descriptions:

| Field       | Type     | Required | Constraints         | Notes                       |
| ----------- | -------- | -------- | ------------------- | --------------------------- |
| \_id        | ObjectId | Auto     | -                   | MongoDB auto-generated ID   |
| userId      | ObjectId | Yes      | Must exist in users | Links todo to user          |
| title       | String   | Yes      | Max 200 chars       | Todo task title             |
| description | String   | No       | Max 1000 chars      | Detailed description        |
| completed   | Boolean  | No       | -                   | Task completion status      |
| priority    | String   | No       | low/medium/high     | Task importance level       |
| dueDate     | Date     | No       | -                   | When task is due            |
| createdAt   | Date     | Auto     | -                   | Todo creation timestamp     |
| updatedAt   | Date     | Auto     | -                   | Last modification timestamp |

### Sample Document:

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "userId": ObjectId("507f1f77bcf86cd799439011"),
  "title": "Complete project report",
  "description": "Prepare and submit the quarterly project report",
  "completed": false,
  "priority": "high",
  "dueDate": ISODate("2025-11-20T23:59:59Z"),
  "createdAt": ISODate("2025-11-14T10:35:00Z"),
  "updatedAt": ISODate("2025-11-14T10:35:00Z")
}
```

---

## Indexes

### For `users` Collection:

```javascript
// Create unique index on email
db.users.createIndex({ email: 1 }, { unique: true });

// Create unique index on username
db.users.createIndex({ username: 1 }, { unique: true });

// Create index on createdAt for sorting
db.users.createIndex({ createdAt: -1 });
```

### For `todos` Collection:

```javascript
// Create index on userId for fast lookups
db.todos.createIndex({ userId: 1 });

// Create compound index on userId and completed status
db.todos.createIndex({ userId: 1, completed: 1 });

// Create compound index on userId and createdAt for sorting
db.todos.createIndex({ userId: 1, createdAt: -1 });

// Create index on userId and priority
db.todos.createIndex({ userId: 1, priority: 1 });
```

---

## Validation Rules

### User Collection Validation:

```javascript
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["username", "email", "password", "mobileNumber", "dob"],
      properties: {
        _id: { bsonType: "objectId" },
        username: {
          bsonType: "string",
          minLength: 3,
          maxLength: 50,
          pattern: "^[a-zA-Z0-9_-]+$",
        },
        email: {
          bsonType: "string",
          pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
        },
        password: { bsonType: "string" },
        mobileNumber: {
          bsonType: "string",
          pattern: "^[0-9]{10}$",
        },
        dob: { bsonType: "date" },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" },
      },
    },
  },
});
```

### Todo Collection Validation:

```javascript
db.createCollection("todos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "title"],
      properties: {
        _id: { bsonType: "objectId" },
        userId: { bsonType: "objectId" },
        title: {
          bsonType: "string",
          maxLength: 200,
        },
        description: {
          bsonType: "string",
          maxLength: 1000,
        },
        completed: { bsonType: "bool" },
        priority: {
          enum: ["low", "medium", "high"],
        },
        dueDate: { bsonType: "date" },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" },
      },
    },
  },
});
```

---

## MongoDB Setup Instructions

### Step 1: Create Database and Collections

```bash
# Connect to your MongoDB cluster
# Then run these commands in MongoDB shell or MongoDB Compass

# Create database (happens automatically when inserting first document)
use todolistDB

# Create collections with validation
db.createCollection("users", {...})
db.createCollection("todos", {...})
```

### Step 2: Create Indexes

```javascript
// Users indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ username: 1 }, { unique: true });
db.users.createIndex({ createdAt: -1 });

// Todos indexes
db.todos.createIndex({ userId: 1 });
db.todos.createIndex({ userId: 1, completed: 1 });
db.todos.createIndex({ userId: 1, createdAt: -1 });
db.todos.createIndex({ userId: 1, priority: 1 });
```

### Step 3: Environment Configuration

Update your `.env` file with the MongoDB connection string:

```
MONGO_URI=mongodb+srv://sandycdeep_db_user:<db_password>@stylespherecluster.1kvduqw.mongodb.net/todolistDB?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_change_this_in_production
PORT=5000
```

---

## API Endpoints

### Authentication Endpoints

#### Sign Up

- **URL:** `/api/auth/signup`
- **Method:** POST
- **Body:**
  ```json
  {
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123",
    "mobileNumber": "9876543210",
    "dob": "1995-05-15"
  }
  ```
- **Response:** Token and user object

#### Login

- **URL:** `/api/auth/login`
- **Method:** POST
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:** Token and user object

#### Get Profile

- **URL:** `/api/auth/profile`
- **Method:** GET
- **Headers:** `Authorization: Bearer <token>`
- **Response:** User profile object

---

### Todo Endpoints

#### Get All Todos

- **URL:** `/api/todos`
- **Method:** GET
- **Headers:** `Authorization: Bearer <token>`
- **Response:** Array of todos for the logged-in user

#### Create Todo

- **URL:** `/api/todos`
- **Method:** POST
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "title": "Complete project",
    "description": "Finish the project report",
    "priority": "high",
    "dueDate": "2025-11-20"
  }
  ```

#### Update Todo

- **URL:** `/api/todos/:id`
- **Method:** PUT
- **Headers:** `Authorization: Bearer <token>`
- **Body:** (any fields to update)

#### Delete Todo

- **URL:** `/api/todos/:id`
- **Method:** DELETE
- **Headers:** `Authorization: Bearer <token>`

#### Toggle Todo Status

- **URL:** `/api/todos/:id/toggle`
- **Method:** PATCH
- **Headers:** `Authorization: Bearer <token>`

---

## Data Relationships

```
users (1) ──── (many) todos
  ↓
  An "id" field in todos collection references users._id
  This creates a one-to-many relationship where one user can have multiple todos
```

---

## Security Considerations

1. **Password Hashing:** Passwords are hashed using bcrypt before storage
2. **JWT Tokens:** Authentication uses JWT tokens with 7-day expiration
3. **Unique Constraints:** Email and username are unique to prevent duplicates
4. **Validation:** All inputs are validated on both client and server side
5. **Authorization:** Users can only access/modify their own todos

---

## Tips for MongoDB Atlas

1. **Create Database:**

   - Go to MongoDB Atlas → Collections
   - Click "Create Database"
   - Database name: `todolistDB`
   - Collection names: `users`, `todos`

2. **Set Network Access:**

   - Whitelist your IP or use `0.0.0.0/0` for development

3. **Monitor Performance:**

   - Use MongoDB Atlas Dashboard to monitor query performance
   - Check indexes to ensure proper query optimization

4. **Backup:**
   - Enable automatic backups in MongoDB Atlas settings

---

This structure provides a robust, scalable, and secure foundation for your Todo List application with proper user authentication and todo management capabilities.
