// helper/validateReading.js
const { SLOTS, MIN_VALUE, MAX_VALUE } = require("./constants");
const { isValidDate, getToday } = require("./dateUtils");

// returns an error message, or null when everything is valid
const validateReading = ({ readingDate, slot, value }) => {
  if (value === undefined || value === null || String(value).trim() === "") {
    return "Please enter a glucose value.";
  }

  const number = Number(value);
  if (!Number.isInteger(number) || number < MIN_VALUE || number > MAX_VALUE) {
    return `Value must be between ${MIN_VALUE} and ${MAX_VALUE} mg/dl.`;
  }

  if (!SLOTS.includes(slot)) return "Please select a valid time slot.";
  if (!readingDate) return "Please select a date.";
  if (!isValidDate(readingDate)) return "Please enter a valid date.";
  if (readingDate > getToday()) return "Date cannot be in the future.";

  return null;
};

module.exports = { validateReading };