const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getTaskStats,
} = require("../controllers/taskController");

const { authMiddleware, adminOnly } = require("../middlewares/authMiddleware");

// CREATE TASK (any logged-in user)
router.post("/", authMiddleware, createTask);

// READ TASKS (any logged-in user)
router.get("/", authMiddleware, getTasks);

// STATS (any logged-in user)
router.get("/stats", authMiddleware, getTaskStats);

// UPDATE TASK (any logged-in user)
router.put("/:id", authMiddleware, updateTask);

// DELETE TASK (admin only)
router.delete("/:id", authMiddleware, adminOnly, deleteTask);

module.exports = router;