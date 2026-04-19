const express = require("express");
const pool = require("../db");
const authMiddleware = require("../middleware/auth");
const router = express.Router();

router.get("/:postId/comments", async (req, res) => {
  try {
    const postId = req.params.postId;
    if (!postId) return req.status(404).json({ message: "no post" });
    const result = await pool.query(
      "SELECT * FROM comments WHERE post_id = ($1)",
      [postId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/:postId/comments", authMiddleware, async (req, res) => {
  try {
    const id = req.user.id;
    if (!id) return res.status(404).json({ message: "not logged in" });
    const postId = req.params.postId;
    const { body } = req.body;
    if (!body) return res.status(404).json({ message: "empty field" });
    const result = await pool.query(
      "INSERT INTO comments (body,user_id, post_id) VALUES ($1,$2,$3) RETURNING *",
      [body, id, postId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
