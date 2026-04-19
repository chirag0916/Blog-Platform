const express = require("express");
const pool = require("../db");
const authMiddleware = require("../middleware/auth");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM posts");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await pool.query("SELECT * FROM posts WHERE id = ($1)", [
      id,
    ]);
    if (!result.rows.length)
      return res.status(404).json({ error: "Post not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", authMiddleware, async (req, res) => {
  try {
    const id = req.user.id;
    if (!id) return res.status(404).json({ message: "not logged in" });
    const { title, body } = req.body;
    if (!title || !body)
      return res.status(404).json({ message: "empty fields" });
    const result = await pool.query(
      "INSERT INTO posts (title,body, user_id) VALUES ($1,$2,$3) RETURNING *",
      [title, body, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const id = req.user.id;
    const result = await pool.query(
      "DELETE FROM posts WHERE id = ($1) AND user_id = $2 RETURNING *",
      [req.params.id, id]
    );
    if (!result.rows.length)
      return res.status(404).json({ error: "Post not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
