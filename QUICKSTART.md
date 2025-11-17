# Quick Start Guide - Todo List Application

## 🚀 Get Running in 5 Minutes

### Prerequisites

- Node.js installed
- MongoDB Atlas account (free tier available)
- VS Code or any text editor

---

## Step 1: Start Backend (Terminal 1)

```bash
cd "e:\REACT SAMPLE2\backend"
npm install
npm run dev
```

✅ You should see: `Server running on port 5000`

---

## Step 2: Start Frontend (Terminal 2)

```bash
cd "e:\REACT SAMPLE2\todolistapp"
npm install
npm start
```

✅ Browser opens automatically at `http://localhost:3000`

---

## Step 3: Create MongoDB Database

1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a new database called `todolistDB`
3. Create two collections:

   - `users` - for storing user accounts
   - `todos` - for storing todos

4. Copy your MongoDB connection string
5. Update `.env` file in backend folder:
   ```
   MONGO_URI=your_connection_string_here
   ```

---

## Step 4: Test the Application

### Sign Up

1. Click "Sign Up"
2. Fill in the form:
   - Username: `testuser` (min 3 chars)
   - Email: `test@example.com`
   - Password: `password123` (min 6 chars)
   - Mobile: `9876543210` (10 digits)
   - DOB: Select any date (you must be 13+)
3. Click "Sign Up"

### Create a Todo

1. Enter title: "Learn React"
2. Add description (optional)
3. Select priority: "High"
4. Set due date (optional)
5. Click "Add Todo"

### Manage Todos

- ✓ **Check** the checkbox to mark as complete
- **✎** Edit button to update
- **✕** Delete button to remove

---

## Database Structure Summary

### Users Table

```
username | email | password (hashed) | mobileNumber | dob
```

### Todos Table

```
userId | title | description | completed | priority | dueDate
```

See `DATABASE_STRUCTURE.md` for complete schema.

---

## Common Commands

### Backend

```bash
npm run dev       # Start with auto-reload
npm start         # Start normally
npm test          # Run tests
```

### Frontend

```bash
npm start         # Start dev server
npm build         # Create production build
npm test          # Run tests
```

---

## API Endpoints Quick Reference

### Authentication

- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login with email/password
- `GET /api/auth/profile` - Get user profile (needs token)

### Todos

- `GET /api/todos` - Get all user's todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo
- `PATCH /api/todos/:id/toggle` - Mark as complete/incomplete

---

## File Structure Overview

```
REACT SAMPLE2/
├── backend/          ← Start with: npm run dev
│   ├── models/       ← Database schemas
│   ├── routes/       ← API endpoints
│   ├── controllers/  ← Business logic
│   └── .env          ← Configuration
│
└── todolistapp/      ← Start with: npm start
    └── src/
        ├── Pages/    ← Login, Signup, TodoList
        ├── contexts/ ← Authentication context
        └── App.js    ← Main routing
```

---

## Validation Rules

### Sign Up

- ✓ Username: 3+ characters
- ✓ Email: Valid format (user@example.com)
- ✓ Password: 6+ characters
- ✓ Mobile: Exactly 10 digits
- ✓ Age: Must be 13+

### Login

- ✓ Email: Required
- ✓ Password: Required

### Todo

- ✓ Title: Required
- ✓ Priority: low/medium/high
- ✓ Due Date: Optional

---

## Troubleshooting

| Problem                    | Solution                               |
| -------------------------- | -------------------------------------- |
| "Port 3000 in use"         | Change port: `PORT=3001 npm start`     |
| "Can't connect to MongoDB" | Check .env file MONGO_URI              |
| "Login fails"              | Make sure user exists in database      |
| "Blank page"               | Check browser console (F12) for errors |
| "CORS error"               | Restart backend server                 |

---

## Features Overview

✅ User authentication with JWT  
✅ Email & password validation  
✅ Todo CRUD operations  
✅ Priority levels & due dates  
✅ Filter todos by priority  
✅ Responsive design  
✅ Secure password hashing  
✅ Protected routes

---

## Next Steps

1. ✅ Application is running
2. 📝 Create an account
3. ➕ Add some todos
4. ✏️ Edit and manage todos
5. 🎨 Customize styles in CSS files
6. 🚀 Deploy to production

---

## Environment Setup

### .env file location: `e:\REACT SAMPLE2\backend\.env`

```
MONGO_URI=mongodb+srv://sandycdeep_db_user:<password>@stylespherecluster.1kvduqw.mongodb.net/todolistDB?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_change_this_in_production
PORT=5000
```

---

## Need Help?

1. **Check backend logs** - Terminal where backend is running
2. **Check frontend console** - F12 in browser → Console tab
3. **Check MongoDB** - Go to MongoDB Atlas dashboard
4. **Read README.md** - Full documentation
5. **Check DATABASE_STRUCTURE.md** - Database schema details

---

Happy Coding! 🎉
