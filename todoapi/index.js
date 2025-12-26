// server.js
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const taskRoutes = require("./routes/task");
const { dbConnection } = require("./db/dbConnection");

// Create Express app
const app = express();
const PORT = process.env.PORT || 5000; // Use environment variable for PORT

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.get("/health", (req, res, next) => {
  res.status(200).json({
    message: "API is working",
    env: process.env.DBURL,
  });
});
app.get("/exit", (req, res) => {
  // Perform actions to stop the server or any other desired actions
  res.send("Server stopped");
  process.exit(0); // This stops the server (not recommended in production)
});
app.use("/api/tasks", taskRoutes); // Use routes

dbConnection();
// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
