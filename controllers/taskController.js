const Task = require("../models/Task");

// CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
      userId: req.user,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL TASKS
exports.getTasks = async (req, res) => {
  try {
    const {
      status,
      priority,
      page = 1,
      limit = 5,
      sort = "dueDate",
      order = "asc",
    } = req.query;

    const query = { userId: req.user };

    // Filtering
    if (status) query.status = status;
    if (priority) query.priority = priority;

    // Sorting
    const sortOption = {};
    sortOption[sort] = order === "asc" ? 1 : -1;

    // Pagination values
    const skip = (page - 1) * limit;

    // Fetch tasks
    const tasks = await Task.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit));

    // Total count for pagination
    const totalTasks = await Task.countDocuments(query);

    res.json({
      tasks,
      totalTasks,
      currentPage: parseInt(page),
      totalPages: Math.ceil(totalTasks / limit),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE TASK
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user },
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE TASK
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user,
    });

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json({ msg: "Task deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// TASK STATS (Analytics)
exports.getTaskStats = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user });

    const total = tasks.length;

    const completed = tasks.filter(t => t.status === "done").length;

    const pending = tasks.filter(t => t.status !== "done").length;

    const overdue = tasks.filter(
      t =>
        t.dueDate &&
        new Date(t.dueDate) < new Date() &&
        t.status !== "done"
    ).length;

    res.json({
      total,
      completed,
      pending,
      overdue,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};