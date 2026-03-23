const express = require("express");
const router = express.Router();
const db = require("../config/db");
const verifyToken = require("../middleware/authMiddleware");

console.log("🔥 TASK ROUTES LOADED");


// =====================
// ➕ CREATE TASK
// =====================
router.post("/", verifyToken, (req, res) => {
  const { title, description, priority, due_date } = req.body;

  const userId = req.user.id; // from JWT

  if (!title) {
    return res.status(400).json("Title is required");
  }

  const sql = `
    INSERT INTO tasks (title, description, priority, due_date, user_id)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [title, description, priority || "medium", due_date || null, userId],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json("Task created successfully");
    }
  );
});


// =====================
// 📥 GET TASKS
// =====================
router.get("/", verifyToken, (req, res) => {
  const user_id = req.user.id;

  db.query("SELECT * FROM tasks WHERE user_id = ?", [user_id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// =====================
// ✏️ UPDATE TASK
// =====================
router.put("/:id", verifyToken, (req, res) => {
  const taskId = req.params.id;
  const { title, description, status } = req.body;

  const sql = "UPDATE tasks SET title=?, description=?, status=? WHERE id=?";

  db.query(sql, [title, description, status, taskId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json("Task updated successfully");
  });
});

// =====================
// ❌ DELETE TASK
// =====================
router.delete("/:id", verifyToken, (req, res) => {
  const taskId = req.params.id;

  db.query("DELETE FROM tasks WHERE id = ?", [taskId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json("Task deleted successfully");
  });
});

module.exports = router;