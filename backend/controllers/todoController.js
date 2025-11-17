const Todo = require("../models/Todo");

// Create Todo
exports.createTodo = async (req, res) => {
  try {
    const { title, description, priority, dueDate, addToCalendar } = req.body;
    const userId = req.userId;

    if (!title) {
      return res
        .status(400)
        .json({ success: false, message: "Todo title is required" });
    }

    const newTodo = new Todo({
      userId,
      title,
      description: description || "",
      priority: priority || "medium",
      dueDate: dueDate ? new Date(dueDate) : null,
      addToCalendar: !!addToCalendar,
    });

    await newTodo.save();

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      todo: newTodo,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Todos for User
exports.getTodos = async (req, res) => {
  try {
    const userId = req.userId;
    const todos = await Todo.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      todos,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Todo
exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed, priority, dueDate, addToCalendar } =
      req.body;
    const userId = req.userId;

    const todo = await Todo.findById(id);
    if (!todo) {
      return res
        .status(404)
        .json({ success: false, message: "Todo not found" });
    }

    if (todo.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this todo",
      });
    }

    if (title) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (completed !== undefined) todo.completed = completed;
    if (priority) todo.priority = priority;
    if (dueDate !== undefined)
      todo.dueDate = dueDate ? new Date(dueDate) : null;
    if (addToCalendar !== undefined) todo.addToCalendar = !!addToCalendar;
    todo.updatedAt = Date.now();

    await todo.save();

    res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      todo,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Todo
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const todo = await Todo.findById(id);
    if (!todo) {
      return res
        .status(404)
        .json({ success: false, message: "Todo not found" });
    }

    if (todo.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this todo",
      });
    }

    await Todo.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Toggle Todo Completion
exports.toggleTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const todo = await Todo.findById(id);
    if (!todo) {
      return res
        .status(404)
        .json({ success: false, message: "Todo not found" });
    }

    if (todo.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this todo",
      });
    }

    todo.completed = !todo.completed;
    todo.updatedAt = Date.now();

    await todo.save();

    res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      todo,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
