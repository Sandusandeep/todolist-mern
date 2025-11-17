# Environment Configuration Guide

## Backend Configuration

### File Location

```
e:\REACT SAMPLE2\backend\.env
```

### Complete .env Template

```env
# MongoDB Database Connection
MONGO_URI=mongodb+srv://sandycdeep_db_user:<password>@stylespherecluster.1kvduqw.mongodb.net/todolistDB?retryWrites=true&w=majority

# JWT Secret Key (Change for production!)
JWT_SECRET=your_jwt_secret_key_change_this_in_production

# Server Port
PORT=5000

# Node Environment (optional)
NODE_ENV=development
```

### Environment Variables Explanation

#### MONGO_URI

- **Purpose:** Connection string to MongoDB database
- **Format:** `mongodb+srv://username:password@cluster.mongodb.net/database?options`
- **Components:**
  - `mongodb+srv://` - MongoDB Atlas protocol
  - `sandycdeep_db_user` - Database username
  - `<password>` - Your MongoDB password
  - `stylespherecluster.1kvduqw.mongodb.net` - Cluster address
  - `/todolistDB` - Database name
  - `?retryWrites=true&w=majority` - Connection options

**Example:**

```
mongodb+srv://sandycdeep_db_user:MyPassword123@stylespherecluster.1kvduqw.mongodb.net/todolistDB?retryWrites=true&w=majority
```

#### JWT_SECRET

- **Purpose:** Secret key for signing JWT tokens
- **Use:** Token generation and validation
- **Requirements:**
  - Should be long (32+ characters)
  - Should be random and unique
  - Should be kept secret
- **Development:** Simple string is fine
- **Production:** Use strong random string

**Examples:**

```
Development: your_jwt_secret_key_change_this_in_production
Production:  aB$%kL9mN2pQ@rT5uV8wX1yZ3cD6eF4gH7jJ0kL2m
```

#### PORT

- **Purpose:** Server listening port
- **Default:** 5000
- **Alternatives:** 3001, 8000, 8080 (if 5000 is in use)

#### NODE_ENV

- **Purpose:** Application environment
- **Values:**
  - `development` - For local development
  - `production` - For production deployment
- **Default:** development

---

## Frontend Configuration

### API Base URL (Hardcoded in Context)

**File:** `todolistapp/src/contexts/Authcontext.js`

```javascript
const API_BASE_URL = "http://localhost:5000/api";
```

### For Production

Update this line to your production backend URL:

```javascript
const API_BASE_URL = "https://your-backend-url.com/api";
```

---

## How Environment Variables Are Used

### In Backend Server

```javascript
// server.js
const mongoUri = process.env.MONGO_URI;
const port = process.env.PORT || 5000;

mongoose.connect(mongoUri);
app.listen(port);
```

### In Authentication Controller

```javascript
// authController.js
const token = jwt.sign(
  { userId: user._id, email: user.email },
  process.env.JWT_SECRET || "your_jwt_secret_key",
  { expiresIn: "7d" }
);
```

### In Auth Middleware

```javascript
// auth.js
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

---

## .env File Setup Instructions

### Step 1: Create .env File

If `.env` doesn't exist:

```bash
cd e:\REACT SAMPLE2\backend
notepad .env
```

### Step 2: Copy Template

Copy the template above into the .env file

### Step 3: Update Values

1. **MONGO_URI:**

   - Get your connection string from MongoDB Atlas
   - Replace `<password>` with actual password
   - Ensure database name is `todolistDB`

2. **JWT_SECRET:**

   - For development: Any string works
   - For production: Use something like:
     ```
     openssl rand -base64 32
     ```

3. **PORT:**
   - Keep as 5000 unless port conflicts

### Step 4: Save File

- Save without any file extension
- File name should be `.env` (with the dot)
- NOT `.env.txt` or `.env.js`

### Step 5: Verify

After saving, restart your backend:

```bash
npm run dev
```

You should see:

```
MongoDB connected
Server running on port 5000
```

---

## Common Configuration Issues

### Issue 1: Wrong MONGO_URI

**Problem:**

```
Error: connect ECONNREFUSED
MongoNetworkError: connect ECONNREFUSED
```

**Solution:**

- Check MONGO_URI in .env file
- Ensure `todolistDB` is in the connection string
- Verify cluster name is correct
- Check if MongoDB Atlas is running

### Issue 2: Wrong JWT Secret

**Problem:**

```
JsonWebTokenError: invalid token
```

**Solution:**

- JWT_SECRET should be the same for all tokens
- Don't change JWT_SECRET after tokens are generated
- For development, any string works

### Issue 3: Port Already in Use

**Problem:**

```
Error: listen EADDRINUSE :::5000
```

**Solution:**

- Change PORT in .env to 3001 or 8000
- Or kill process using port 5000:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

### Issue 4: .env File Not Being Read

**Problem:**

```
TypeError: Cannot read property of undefined
```

**Solution:**

- Ensure `require('dotenv').config()` is at top of server.js
- Check .env file is in backend folder
- Restart server after creating/updating .env
- Check file name is exactly `.env` (no extension)

---

## Production Environment Setup

### Backend (.env for Production)

```env
# Production MongoDB
MONGO_URI=mongodb+srv://sandycdeep_db_user:<password>@stylespherecluster.1kvduqw.mongodb.net/todolistDB?retryWrites=true&w=majority

# Strong JWT Secret
JWT_SECRET=aB$%kL9mN2pQ@rT5uV8wX1yZ3cD6eF4gH7jJ0kL2m

# Production Port
PORT=5000

# Production Environment
NODE_ENV=production
```

### Frontend (For Production)

Update in `todolistapp/src/contexts/Authcontext.js`:

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || "https://api.yourapp.com";
```

Create `.env.production` in todolistapp:

```
REACT_APP_API_URL=https://api.yourapp.com
```

---

## Security Best Practices

1. **Never commit .env to Git**

   - Add to `.gitignore`:
     ```
     .env
     .env.local
     .env.*.local
     ```

2. **Use strong JWT_SECRET in production**

   - Generate: `openssl rand -base64 32`
   - Keep it confidential
   - Rotate periodically

3. **MongoDB Password**

   - Use strong, random password
   - Don't share connection string
   - Whitelist specific IPs if possible

4. **Environment Parity**

   - Use similar config for dev and prod
   - Only change database and secrets

5. **Access Control**
   - Only authorized people have .env
   - No .env in version control
   - Use secrets manager for production

---

## Variable Reference

### All Possible Environment Variables

#### Backend Variables

```env
# Database
MONGO_URI                   # MongoDB connection string (required)
MONGO_OPTIONS_USE_NEW_PARSER  # MongoDB option (default: true)

# JWT
JWT_SECRET                  # Secret for signing tokens (required)
JWT_EXPIRE                  # Token expiration time (default: 7d)

# Server
PORT                        # Server port (default: 5000)
NODE_ENV                    # Environment (development/production)

# Logging (optional)
LOG_LEVEL                   # Log verbosity (error/warn/info/debug)

# CORS (optional)
CORS_ORIGIN                 # Allowed origins (default: *)
```

#### Frontend Variables

```env
REACT_APP_API_URL          # Backend API URL
REACT_APP_VERSION          # App version
```

---

## Testing Configuration

### Development .env

```env
MONGO_URI=mongodb+srv://sandycdeep_db_user:<password>@stylespherecluster.1kvduqw.mongodb.net/todolistDB?retryWrites=true&w=majority
JWT_SECRET=dev_secret_key_123
PORT=5000
NODE_ENV=development
```

### Testing .env

```env
MONGO_URI=mongodb+srv://sandycdeep_db_user:<password>@stylespherecluster.1kvduqw.mongodb.net/todolistDB_test?retryWrites=true&w=majority
JWT_SECRET=test_secret_key_123
PORT=5001
NODE_ENV=test
```

---

## Verification Checklist

- [ ] .env file exists in backend folder
- [ ] MONGO_URI is correct and includes database name
- [ ] Database exists in MongoDB Atlas
- [ ] Collections (users, todos) are created
- [ ] JWT_SECRET is set
- [ ] PORT is not in use
- [ ] Backend starts without errors
- [ ] MongoDB connection successful
- [ ] Frontend API_BASE_URL points to backend
- [ ] Can create account and todos

---

## Quick Reference

### Get MongoDB Connection String

1. Go to https://cloud.mongodb.com
2. Click your cluster
3. Click "Connect" → "Connect your application"
4. Copy connection string
5. Replace `<password>` with actual password
6. Add `/todolistDB` to database name

### Generate JWT Secret

```bash
# On Windows (PowerShell)
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes(32)))

# On Mac/Linux
openssl rand -base64 32
```

### Verify Configuration

```bash
# Check backend starts
cd backend
npm run dev

# Check connection in another terminal
curl http://localhost:5000/
# Should return: { "message": "Todo List API is running" }
```

---

## Environment Configuration Complete! ✅

Your environment is now configured and ready. Start the servers:

```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd todolistapp && npm start
```

Both should connect without errors. Happy coding! 🚀
