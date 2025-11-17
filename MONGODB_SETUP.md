# MongoDB Setup Instructions

## Complete Step-by-Step Guide

### Your MongoDB Connection Details

```
URL: https://cloud.mongodb.com
Username: sandycdeep_db_user
Cluster: StyleSphereCluster
```

---

## Step 1: Access Your MongoDB Atlas Cluster

1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Sign in with your account
3. Click on your cluster: **StyleSphereCluster**
4. Click **Collections** tab

---

## Step 2: Create Database (If Not Exists)

1. Click **+ Create Database**
2. **Database name:** `todolistDB`
3. **Collection name:** `users` (for first collection)
4. Click **Create**

---

## Step 3: Create Collections

### Create Users Collection:

1. In the Collections tab, click **+ Create Collection**
2. Database: Select `todolistDB`
3. Collection name: `users`
4. Click **Create**

### Create Todos Collection:

1. Click **+ Create Collection** again
2. Database: Select `todolistDB`
3. Collection name: `todos`
4. Click **Create**

**Result:**

```
todolistDB
├── users (collection)
└── todos (collection)
```

---

## Step 4: Create Indexes for Performance

### For Users Collection:

1. Click on **users** collection
2. Go to **Indexes** tab
3. Click **+ Create Index**

**Create Index 1:**

- Field: `email`
- Type: `1` (Ascending)
- Options: ✓ Unique
- Click **Create Index**

**Create Index 2:**

- Field: `username`
- Type: `1` (Ascending)
- Options: ✓ Unique
- Click **Create Index**

### For Todos Collection:

1. Click on **todos** collection
2. Go to **Indexes** tab
3. Click **+ Create Index**

**Create Index 1:**

- Field: `userId`
- Type: `1` (Ascending)
- Click **Create Index**

**Create Index 2 (Compound Index):**

- Fields:
  - `userId`: `1`
  - `completed`: `1`
- Click **Create Index**

---

## Step 5: Get Your Connection String

1. Click **Connect** button
2. Choose **Connect your application**
3. Select:
   - Language: **Node.js**
   - Version: **4.1 or later** (or latest)
4. Copy the connection string

**Your string will look like:**

```
mongodb+srv://sandycdeep_db_user:<password>@stylespherecluster.1kvduqw.mongodb.net/?retryWrites=true&w=majority
```

5. Replace `<password>` with your actual password
6. Replace `/?retryWrites` with `/todolistDB?retryWrites`

**Final URL:**

```
mongodb+srv://sandycdeep_db_user:<password>@stylespherecluster.1kvduqw.mongodb.net/todolistDB?retryWrites=true&w=majority
```

---

## Step 6: Update Backend .env File

1. Open file: `e:\REACT SAMPLE2\backend\.env`
2. Update MONGO_URI:

```
MONGO_URI=mongodb+srv://sandycdeep_db_user:<password>@stylespherecluster.1kvduqw.mongodb.net/todolistDB?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_change_this_in_production
PORT=5000
```

3. Save the file

---

## Step 7: Test Connection

1. Navigate to backend folder:

```bash
cd "e:\REACT SAMPLE2\backend"
```

2. Start the server:

```bash
npm run dev
```

3. Check for message:

```
MongoDB connected
Server running on port 5000
```

✅ If you see this, connection is successful!

---

## Database Collections Schema

### Users Collection Documents

When a user signs up, a document like this is created:

```json
{
  "_id": ObjectId("..."),
  "username": "john_doe",
  "email": "john@example.com",
  "password": "$2a$10$...",  // hashed password
  "mobileNumber": "9876543210",
  "dob": ISODate("1995-05-15T00:00:00Z"),
  "createdAt": ISODate("2025-11-14T10:30:00Z"),
  "updatedAt": ISODate("2025-11-14T10:30:00Z")
}
```

### Todos Collection Documents

When a user creates a todo:

```json
{
  "_id": ObjectId("..."),
  "userId": ObjectId("..."),  // references users collection
  "title": "Complete project",
  "description": "Finish the project report",
  "completed": false,
  "priority": "high",
  "dueDate": ISODate("2025-11-20T23:59:59Z"),
  "createdAt": ISODate("2025-11-14T10:35:00Z"),
  "updatedAt": ISODate("2025-11-14T10:35:00Z")
}
```

---

## Viewing Data in MongoDB Atlas

1. Click on **Collections** in MongoDB Atlas
2. Select database: `todolistDB`
3. Select collection: `users` or `todos`
4. Click **Find** to view documents
5. Documents appear as JSON

**To insert test data manually:**

1. Click **+ Insert Document**
2. Enter JSON data
3. Click **Insert**

---

## Troubleshooting Connection Issues

### Issue 1: "connect ECONNREFUSED"

**Solution:**

- Check MongoDB URI in .env file
- Ensure database name is `todolistDB`
- Verify cluster name is correct

### Issue 2: "MongoNetworkError"

**Solution:**

- Go to MongoDB Atlas → Network Access
- Add IP address: `0.0.0.0/0` (for development)
- Or add your specific IP

### Issue 3: "Authentication failed"

**Solution:**

- Verify username and password in connection string
- Check password has special characters escaped properly
- Example: `password@123` becomes `password%40123`

### Issue 4: "Database not found"

**Solution:**

- Ensure database `todolistDB` is created
- Insert first document to auto-create database
- Verify spelling: `todolistDB` (all lowercase)

---

## MongoDB Commands Reference

### Create Database and Collections

```javascript
// Switch to database (creates if doesn't exist)
use todolistDB

// Create collections
db.createCollection("users")
db.createCollection("todos")

// Create unique indexes
db.users.createIndex({ "email": 1 }, { unique: true })
db.users.createIndex({ "username": 1 }, { unique: true })

// Create regular indexes
db.todos.createIndex({ "userId": 1 })
db.todos.createIndex({ "userId": 1, "completed": 1 })

// View all collections
show collections

// View all documents in a collection
db.users.find()
db.todos.find()

// Count documents
db.users.countDocuments()

// Delete collection
db.users.drop()

// Delete database
db.dropDatabase()
```

---

## MongoDB Atlas Dashboard Navigation

### Main Menu:

- **Databases** - View and manage databases
- **Collections** - Browse documents
- **Indexes** - View and create indexes
- **Search Indexes** - Full-text search
- **Analytics** - Performance metrics
- **Network Access** - IP whitelisting
- **Database Users** - User credentials

### Collections View:

- **Find** - Query documents with filters
- **Indexes** - Manage indexes
- **Schema** - View collection schema
- **Validation** - Schema validation rules

---

## Important Notes

⚠️ **For Development:**

- Use `0.0.0.0/0` in Network Access (allows all IPs)
- Keep JWT_SECRET simple during development

⚠️ **For Production:**

- Use specific IP addresses in Network Access
- Use strong JWT_SECRET
- Enable SSL/TLS
- Use connection string with authentication
- Enable database backups
- Monitor query performance

---

## Next Steps

1. ✅ Create database `todolistDB`
2. ✅ Create collections `users` and `todos`
3. ✅ Create indexes for performance
4. ✅ Update .env with connection string
5. ✅ Start backend server
6. ✅ Test application
7. ✅ Create account and todos

---

## Support Resources

- **MongoDB Atlas Docs:** https://docs.mongodb.com/atlas/
- **Connection String Format:** https://docs.mongodb.com/manual/reference/connection-string/
- **Node.js Driver:** https://docs.mongodb.com/drivers/node/
- **Mongoose ODM:** https://mongoosejs.com/

---

## Connection String Cheat Sheet

**Format:**

```
mongodb+srv://username:password@cluster.mongodb.net/database?options
```

**Your Details:**

```
mongodb+srv://sandycdeep_db_user:<PASSWORD>@stylespherecluster.1kvduqw.mongodb.net/todolistDB?retryWrites=true&w=majority
```

**Common Options:**

- `retryWrites=true` - Automatic retry on network failures
- `w=majority` - Wait for write acknowledgment
- `appName=AppName` - Identify application

---

Everything is ready! Your MongoDB database is now set up and ready for the Todo List Application. 🎉
