// helper/dateUtils.js
const pad = (n) => String(n).padStart(2, "0");

// today as "YYYY-MM-DD" (server's local date)
const getToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

// true only for real calendar dates like "2026-12-01"
const isValidDate = (str) => {
  if (typeof str !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const [y, m, d] = str.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
};

// 1st of the selected month -> selected date
const getMonthToDateRange = (dateStr) => {
  const [y, m] = dateStr.split("-");
  return { from: `${y}-${m}-01`, to: dateStr };
};

// whole previous month (handles January -> December of last year)
const getPreviousMonthRange = (dateStr) => {
  const [y, m] = dateStr.split("-").map(Number);
  const year = m === 1 ? y - 1 : y;
  const month = m === 1 ? 12 : m - 1;
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return {
    from: `${year}-${pad(month)}-01`,
    to: `${year}-${pad(month)}-${pad(lastDay)}`,
  };
};

module.exports = { getToday, isValidDate, getMonthToDateRange, getPreviousMonthRange };