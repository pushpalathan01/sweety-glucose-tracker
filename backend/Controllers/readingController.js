// Controllers/readingController.js
const Reading = require("../Models/ReadingModel");
const { validateReading } = require("../helper/validateReading");
const { SLOT_LABELS, MAX_READINGS_PER_DAY } = require("../helper/constants");

// shared by create and update; excludeId skips the reading being edited
const findConflict = async (userId, readingDate, slot, excludeId = null) => {
  const count = await Reading.countByDate(userId, readingDate, excludeId);
  if (count >= MAX_READINGS_PER_DAY) {
    return { status: 400, message: "You can add only 4 readings per day." };
  }

  const slotTaken = await Reading.findBySlot(userId, readingDate, slot, excludeId);
  if (slotTaken) {
    const label = SLOT_LABELS[slot];
    const article = /^[aeiou]/i.test(label) ? "an" : "a";
    return {
      status: 409,
      message: `You already have ${article} ${label} reading for this date.`,
    };
  }

  return null;
};

const createReading = async (req, res) => {
  try {
    const { readingDate, slot, value } = req.body;
    const userId = req.user.id;

    const errorMessage = validateReading({ readingDate, slot, value });
    if (errorMessage) {
      return res.status(400).json({ message: errorMessage });
    }

    const conflict = await findConflict(userId, readingDate, slot);
    if (conflict) {
      return res.status(conflict.status).json({ message: conflict.message });
    }

    const reading = await Reading.create({
      userId,
      readingDate,
      slot,
      value: Number(value),
    });
    res.status(201).json({ message: "Reading created", reading });
  } catch (err) {
    // safety net: the database UNIQUE constraint caught a duplicate
    if (err.code === "23505") {
      return res
        .status(409)
        .json({ message: "You already have a reading for this slot on this date." });
    }
    console.error("Error creating reading:", err);
    res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

const getReadings = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 20, 1), 100);
    const offset = (page - 1) * limit;

    const [readings, total] = await Promise.all([
      Reading.findAll(userId, limit, offset),
      Reading.countAll(userId),
    ]);

    res.json({
      readings,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error("Error fetching readings:", err);
    res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

const updateReading = async (req, res) => {
  try {
    const { id } = req.params;
    const { readingDate, slot, value } = req.body;
    const userId = req.user.id;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({ message: "Invalid reading id." });
    }

    const errorMessage = validateReading({ readingDate, slot, value });
    if (errorMessage) {
      return res.status(400).json({ message: errorMessage });
    }

    const conflict = await findConflict(userId, readingDate, slot, Number(id));
    if (conflict) {
      return res.status(conflict.status).json({ message: conflict.message });
    }

    const reading = await Reading.update(Number(id), userId, {
      readingDate,
      slot,
      value: Number(value),
    });
    if (!reading) {
      return res.status(404).json({ message: "Reading not found." });
    }

    res.json({ message: "Reading updated", reading });
  } catch (err) {
    if (err.code === "23505") {
      return res
        .status(409)
        .json({ message: "You already have a reading for this slot on this date." });
    }
    console.error("Error updating reading:", err);
    res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

const deleteReading = async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({ message: "Invalid reading id." });
    }

    const deleted = await Reading.remove(Number(id), req.user.id);
    if (!deleted) {
      return res.status(404).json({ message: "Reading not found." });
    }

    res.json({ message: "Reading deleted" });
  } catch (err) {
    console.error("Error deleting reading:", err);
    res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

module.exports = { createReading, getReadings, updateReading, deleteReading };