// Controllers/reportController.js
const Report = require("../Models/ReportModel");
const {
  getToday,
  isValidDate,
  getMonthToDateRange,
  getPreviousMonthRange,
} = require("../helper/dateUtils");

// GET /api/reports?date=2026-10-15  (date defaults to today)
const getReports = async (req, res) => {
  try {
    const userId = req.user.id;
    const date = req.query.date || getToday();

    if (!isValidDate(date)) {
      return res
        .status(400)
        .json({ message: "Please provide a valid date (YYYY-MM-DD)." });
    }

    const dailyRange = { from: date, to: date };
    const monthToDateRange = getMonthToDateRange(date);
    const monthlyRange = getPreviousMonthRange(date);

    const [dailyStats, monthToDateStats, monthlyStats, dailyReadings] =
      await Promise.all([
        Report.getStats(userId, dailyRange.from, dailyRange.to),
        Report.getStats(userId, monthToDateRange.from, monthToDateRange.to),
        Report.getStats(userId, monthlyRange.from, monthlyRange.to),
        Report.getDailyReadings(userId, date),
      ]);

    res.json({
      date,
      daily: { range: dailyRange, ...dailyStats, readings: dailyReadings },
      monthToDate: { range: monthToDateRange, ...monthToDateStats },
      monthly: { range: monthlyRange, ...monthlyStats },
    });
  } catch (err) {
    console.error("Error generating reports:", err);
    res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

module.exports = { getReports };