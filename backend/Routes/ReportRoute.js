// Routes/ReportRoute.js
const express = require("express");
const protect = require("../middleware/authMiddleware");
const { getReports } = require("../Controllers/reportController");

const router = express.Router();

router.get("/", protect, getReports);

module.exports = router;