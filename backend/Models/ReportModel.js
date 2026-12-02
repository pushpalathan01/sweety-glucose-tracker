// Models/ReportModel.js
const pool = require("../config/db");

const SLOT_ORDER = `CASE slot WHEN 'morning' THEN 1 WHEN 'after_breakfast' THEN 2
                    WHEN 'after_lunch' THEN 3 ELSE 4 END`;

// highest, lowest, average (1 decimal) and count for a date range
const getStats = async (userId, from, to) => {
  const { rows } = await pool.query(
    `SELECT MAX(value) AS highest,
            MIN(value) AS lowest,
            ROUND(AVG(value), 1) AS average,
            COUNT(*)::int AS count
     FROM readings
     WHERE user_id = $1 AND reading_date BETWEEN $2 AND $3`,
    [userId, from, to]
  );
  const row = rows[0];
  return {
    highest: row.highest,
    lowest: row.lowest,
    average: row.average === null ? null : Number(row.average),
    count: row.count,
  };
};

// every reading on one date, in slot order (for the daily report list)
const getDailyReadings = async (userId, date) => {
  const { rows } = await pool.query(
    `SELECT id, reading_date AS "readingDate", slot, value
     FROM readings
     WHERE user_id = $1 AND reading_date = $2
     ORDER BY ${SLOT_ORDER}`,
    [userId, date]
  );
  return rows;
};

module.exports = { getStats, getDailyReadings };