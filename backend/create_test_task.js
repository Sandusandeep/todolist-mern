const mongoose = require("mongoose");
const User = require("./models/User.js");
const Todo = require("./models/Todo.js");

mongoose
  .connect(
    "mongodb+srv://sandycdeep_db_user:oBqeuPtE03QnqQBK@stylespherecluster.1kvduqw.mongodb.net/todolistDB_app?retryWrites=true&w=majority",
    {
      serverSelectionTimeoutMS: 30000,
      connectTimeoutMS: 30000,
    }
  )
  .then(async () => {
    try {
      // Find first user
      const user = await User.findOne();
      if (!user) {
        console.log("No users found. Please sign up first.");
        process.exit(1);
      }

      console.log("Using user:", user.username);

      // Create a test task for Nov 20
      const testTodo = new Todo({
        userId: user._id,
        title: "Test Calendar Task",
        description: "This is a test task for calendar",
        priority: "high",
        completed: false,
        addToCalendar: true,
        dueDate: new Date(2025, 10, 20), // November 20, 2025
      });

      await testTodo.save();
      console.log("✓ Test task created successfully!");
      console.log("  Title:", testTodo.title);
      console.log("  Due Date:", testTodo.dueDate);
      console.log("  Add to Calendar:", testTodo.addToCalendar);

      process.exit(0);
    } catch (err) {
      console.error("Error:", err.message);
      process.exit(1);
    }
  })
  .catch((err) => {
    console.error("Connection error:", err.message);
    process.exit(1);
  });
