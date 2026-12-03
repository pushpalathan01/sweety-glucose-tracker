// simple colour hint: below 70 low, 70-180 in range, above 180 high
export const getStatus = (value) => {
  if (value < 70) return { label: "Low", classes: "bg-rose-100 text-rose-700" };
  if (value <= 180) return { label: "In range", classes: "bg-emerald-100 text-emerald-700" };
  return { label: "High", classes: "bg-amber-100 text-amber-700" };
};