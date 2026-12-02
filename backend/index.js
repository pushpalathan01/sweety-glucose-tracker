// index.js
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require("dotenv");
const pool = require("./config/db");

const authRoutes = require("./Routes/AuthRoute");
const readingRoutes = require("./Routes/ReadingRoute");
const reportRoutes = require("./Routes/ReportRoute");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to the Sweety API");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/readings", readingRoutes);
app.use("/api/reports", reportRoutes);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// PostgreSQL Connection, then start the server
pool
  .query("SELECT 1")
  .then(() => {
    console.log("✅ PostgreSQL Connected");
    if (process.env.NODE_ENV !== "test") {
      app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
    }
  })
  .catch((err) => console.error("❌ PostgreSQL Connection Error:", err));

module.exports = app;