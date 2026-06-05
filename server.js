const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Task Management Backend is Running 🚀");
});

app.get("/tasks", (req, res) => {
  res.json([
    { id: 1, task: "Learn Node.js" },
    { id: 2, task: "Build API" }
  ]);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});