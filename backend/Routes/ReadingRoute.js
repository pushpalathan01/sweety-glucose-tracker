// Routes/ReadingRoute.js
const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  createReading,
  getReadings,
  updateReading,
  deleteReading,
} = require("../Controllers/readingController");

const router = express.Router();

router.use(protect); // every reading route needs a logged-in user

router.get("/", getReadings);
router.post("/", createReading);
router.put("/:id", updateReading);
router.delete("/:id", deleteReading);

module.exports = router;