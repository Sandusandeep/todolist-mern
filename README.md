# Todo List Application - Complete Setup Guide

This is a full-stack Todo List Application with User Authentication built with React, Node.js, Express, and MongoDB.

## Features

✅ **User Authentication**

- Sign Up with validation (username, email, password, mobile, DOB)
- Login with email and password
- JWT token-based authentication
- Age verification (minimum 13 years)
- Password hashing with bcrypt

✅ **Todo Management**

- Create, Read, Update, Delete todos
- Mark todos as complete/incomplete
- Priority levels (Low, Medium, High)
- Due dates for tasks
- Filter todos by priority
- User-specific todo isolation

✅ **Form Validation**

- Email validation
- Password strength validation
- Mobile number validation (10 digits)
- Date of birth validation
- Error messages with proper feedback

✅ **Responsive Design**

- Mobile-friendly UI
- Beautiful gradient designs
- Smooth transitions and animations
- Clean and intuitive interface

---

## Tech Stack

### Frontend

- **React 19** - UI Library
- **React Router v7** - Routing
- **CSS3** - Styling with gradients and animations
- **JavaScript ES6+** - Modern JavaScript

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL Database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

---

## Project Structure

```
REACT SAMPLE2/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── todoController.js
│   ├── models/
│   │   ├── User.js
│   │   └── Todo.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── todoRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── todolistapp/
│   ├── src/
│   │   ├── contexts/
│   │   │   └── Authcontext.js
│   │   ├── Pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── TodoList.jsx
│   │   │   ├── Auth.css
│   │   │   └── TodoList.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   └── package.json
│
└── DATABASE_STRUCTURE.md
```

---

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account or local MongoDB
- Git (optional)

---

### Step 1: Clone/Download the Project

```bash
# Navigate to your workspace
cd "e:\REACT SAMPLE2"
```

---

### Step 2: Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (already created)
# Verify the .env file has your MongoDB URI:
# MONGO_URI=mongodb+srv://sandycdeep_db_user:<password>@stylespherecluster.1kvduqw.mongodb.net/todolistDB?retryWrites=true&w=majority
# JWT_SECRET=your_jwt_secret_key_change_this_in_production
# PORT=5000

# Start backend server
npm run dev
# or for production:
npm start
```

**Backend will run on:** `http://localhost:5000`

---

### Step 3: Setup Frontend

Open a new terminal window:

```bash
# Navigate to frontend directory
cd todolistapp

# Install dependencies
npm install

# Start React development server
npm start
```

**Frontend will run on:** `http://localhost:3000`

---

### Step 4: Setup MongoDB

1. **Go to MongoDB Atlas:** https://cloud.mongodb.com

2. **Create Database:**

   - Click on "Collections"
   - Click "Create Database" or "Create" button
   - Database name: `todolistDB`
   - Create two collections: `users` and `todos`

3. **Create Indexes (Optional but Recommended):**

   In MongoDB Atlas, go to your database and run these commands:

   ```javascript
   // Users indexes
   db.users.createIndex({ email: 1 }, { unique: true });
   db.users.createIndex({ username: 1 }, { unique: true });

   // Todos indexes
   db.todos.createIndex({ userId: 1 });
   db.todos.createIndex({ userId: 1, completed: 1 });
   ```

4. **Check Connection:**
   - Update the `.env` file in backend with your MongoDB URI
   - Your URI format should be:
     ```
     mongodb+srv://username:password@cluster.mongodb.net/todolistDB?retryWrites=true&w=majority
     ```

---

## Usage

### First Time Setup

1. **Access the Application:**

   - Open browser and go to: `http://localhost:3000`
   - You'll be redirected to the login page

2. **Create an Account:**

   - Click "Sign Up"
   - Fill in all required fields:
     - Username (min 3 characters)
     - Email (valid format)
     - Password (min 6 characters)
     - Confirm Password
     - Mobile Number (10 digits)
     - Date of Birth (age must be >= 13 years)
   - Click "Sign Up"

3. **Login:**

   - Use your email and password
   - Click "Login"

4. **Manage Todos:**
   - Add new todos with title, description, priority, and due date
   - Mark todos as complete by clicking the checkbox
   - Edit todos by clicking the edit button
   - Delete todos by clicking the delete button
   - Filter todos by priority

---

## API Documentation

### Authentication Endpoints

#### Sign Up

```
POST /api/auth/signup
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "mobileNumber": "9876543210",
  "dob": "1995-05-15"
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

#### Login

```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

---

### Todo Endpoints

All todo endpoints require authorization header:

```
Authorization: Bearer <token>
```

#### Get All Todos

```
GET /api/todos
Response: Array of todos for the user
```

#### Create Todo

```
POST /api/todos
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the project report",
  "priority": "high",
  "dueDate": "2025-11-20"
}

Response:
{
  "success": true,
  "message": "Todo created successfully",
  "todo": { ...todo object }
}
```

#### Update Todo

```
PUT /api/todos/:id
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "priority": "medium",
  "dueDate": "2025-11-22",
  "completed": false
}
```

#### Toggle Todo Status

```
PATCH /api/todos/:id/toggle
Response: Updated todo with toggled completion status
```

#### Delete Todo

```
DELETE /api/todos/:id
Response: { "success": true, "message": "Todo deleted successfully" }
```

---

## Validation Rules

### Sign Up Validation

- ✓ Username: Min 3 characters, alphanumeric + underscore/hyphen
- ✓ Email: Valid email format
- ✓ Password: Min 6 characters
- ✓ Confirm Password: Must match password
- ✓ Mobile: Exactly 10 digits (0-9)
- ✓ DOB: Age must be at least 13 years old

### Login Validation

- ✓ Email: Required and valid format
- ✓ Password: Required

### Todo Validation

- ✓ Title: Required (max 200 characters)
- ✓ Description: Optional (max 1000 characters)
- ✓ Priority: low, medium, or high
- ✓ Due Date: Optional, must be valid date

---

## Database Schema

### Users Collection

```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  mobileNumber: String,
  dob: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Todos Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to users),
  title: String,
  description: String,
  completed: Boolean,
  priority: String (low/medium/high),
  dueDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

See `DATABASE_STRUCTURE.md` for detailed schema information.

---

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token-based authentication
- ✅ Token expiration (7 days)
- ✅ Server-side input validation
- ✅ Client-side form validation
- ✅ User-specific data isolation
- ✅ CORS enabled for frontend communication
- ✅ Protected routes (todo endpoints require authentication)

---

## Troubleshooting

### 1. Backend Connection Error

**Problem:** "Cannot connect to MongoDB"
**Solution:**

- Check MongoDB URI in `.env` file
- Verify database name is `todolistDB`
- Ensure your IP is whitelisted in MongoDB Atlas
- Try: `Network Access` → `Add IP Address` → `0.0.0.0/0` (for development)

### 2. Frontend Cannot Connect to Backend

**Problem:** "Failed to fetch from localhost:5000"
**Solution:**

- Ensure backend is running on port 5000
- Check CORS is enabled in backend
- Verify API_BASE_URL in frontend context points to correct URL

### 3. Authentication Fails

**Problem:** "Invalid email or password"
**Solution:**

- Verify email exists in database
- Check password is correct (case-sensitive)
- Try signing up with a new account

### 4. Todos Not Loading

**Problem:** "Error fetching todos"
**Solution:**

- Check if you're logged in
- Verify token is valid and not expired
- Check browser console for detailed error message
- Ensure backend is running

### 5. Port Already in Use

**Problem:** "Port 3000 or 5000 is already in use"
**Solution:**

```bash
# Kill process using port 3000 (frontend)
# On Windows: netstat -ano | findstr :3000
# On Mac/Linux: lsof -i :3000

# Kill process using port 5000 (backend)
# On Windows: netstat -ano | findstr :5000
# On Mac/Linux: lsof -i :5000
```

---

## Environment Variables

### Backend (.env)

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/todolistDB?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
PORT=5000
```

### Frontend (No .env needed - hardcoded in context)

- API_BASE_URL: `http://localhost:5000/api`

---

## Production Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Set environment variables in hosting platform
2. Update MongoDB to allow all IPs or specific server IP
3. Use `npm start` command
4. Update frontend API_BASE_URL to production backend URL

### Frontend Deployment (Vercel/Netlify)

1. Build: `npm run build`
2. Deploy build folder
3. Update API_BASE_URL to production backend URL
4. Configure environment variables if needed

---

## Performance Optimization

- Database indexes on frequently queried fields (userId, email, username)
- JWT token caching in localStorage
- Lazy loading of components
- Efficient state management with React Context
- Debounced form validation

---

## Contributing

Feel free to modify and extend this project with additional features:

- Email verification
- Password reset functionality
- User profile editing
- Todo sharing/collaboration
- Notifications
- Dark mode
- Multiple language support

---

## License

This project is free to use and modify for educational purposes.

---

## Support

For issues or questions:

1. Check the Troubleshooting section
2. Review the API Documentation
3. Check browser console for errors
4. Check backend server logs

---

## Version

- **Version:** 1.0.0
- **Last Updated:** November 14, 2025
- **Node:** v14+
- **React:** 19.2.0
- **Express:** 5.1.0
- **MongoDB:** 8.19.3

---

Happy Coding! 🚀
