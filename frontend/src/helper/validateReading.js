import { MIN_VALUE, MAX_VALUE } from "./constants";
import { getToday } from "./dateUtils";

// returns an error message, or null if valid
export const validateReading = ({ readingDate, slot, value }) => {
  if (String(value).trim() === "") return "Please enter a glucose value.";

  const number = Number(value);
  if (!Number.isInteger(number) || number < MIN_VALUE || number > MAX_VALUE) {
    return `Value must be between ${MIN_VALUE} and ${MAX_VALUE} mg/dl.`;
  }

  if (!slot) return "Please select a time slot.";
  if (!readingDate) return "Please select a date.";
  if (readingDate > getToday()) return "Date cannot be in the future.";

  return null;
};