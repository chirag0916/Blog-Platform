const express = require("express");
const app = express();
const authRoutes = require("./routes/auth");
const cors = require("cors");
const postRoutes = require("./routes/posts");
const commentRoutes = require("./routes/comments");

app.use(cors());
app.use(express.json());
app.use("/api/posts", postRoutes);
app.use("/api/posts", commentRoutes);

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API working");
});

module.exports = app;
