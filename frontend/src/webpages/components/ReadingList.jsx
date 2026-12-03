import { SLOT_LABELS, MAX_READINGS_PER_DAY } from "../../helper/constants";
import { formatDate } from "../../helper/dateUtils";
import { getStatus } from "../../helper/glucose";
import { cardClass } from "../../helper/ui";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
// group the (already sorted) readings by date
const groupByDate = (readings) => {
  const groups = [];
  readings.forEach((r) => {
    const last = groups[groups.length - 1];
    if (last && last.date === r.readingDate) last.items.push(r);
    else groups.push({ date: r.readingDate, items: [r] });
  });
  return groups;
};

const ReadingList = ({ readings, loading, editingId, onEdit, onDelete }) => {
  if (loading) {
    return <div className={`${cardClass} text-sm text-slate-500`}>Loading readings...</div>;
  }

  if (readings.length === 0) {
    return (
      <div className={`${cardClass} py-12 text-center`}>
        <p className="text-4xl">🩸</p>
        <p className="mt-3 font-medium text-slate-800">No readings yet</p>
        <p className="mt-1 text-sm text-slate-500">Add your first reading using the form.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-h-[90vh] overflow-y-auto">
      {groupByDate(readings).map((group) => (
        <div key={group.date} className={`${cardClass} p-0`}>
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
            <h3 className="font-semibold text-slate-900">{formatDate(group.date)}</h3>
            <span className="text-xs font-medium text-slate-500">
              {group.items.length}/{MAX_READINGS_PER_DAY} readings
            </span>
          </div>
          <ul className="divide-y divide-slate-100">
            {group.items.map((r) => {
              const status = getStatus(r.value);
              return (
                <li
                  key={r.id}
                  className={`flex items-center justify-between gap-3 px-5 py-3 ${
                    editingId === r.id ? "bg-teal-50/60" : ""
                  }`}
                >
                  <div>
                    <p className="text-sm text-slate-500">{SLOT_LABELS[r.slot]}</p>
                    <p className="text-xl font-semibold text-slate-900">
                      {r.value} <span className="text-sm font-normal text-slate-400">mg/dl</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${status.classes}`}>
    {status.label}
  </span>
  <button
    onClick={() => onEdit(r)}
    title="Edit reading"
    aria-label="Edit reading"
    className="rounded-lg p-2 text-teal-700 transition hover:bg-teal-50"
  >
    <FiEdit2 className="h-4 w-4" />
  </button>
  <button
    onClick={() => onDelete(r)}
    title="Delete reading"
    aria-label="Delete reading"
    className="rounded-lg p-2 text-rose-600 transition hover:bg-rose-50"
  >
    <FiTrash2 className="h-4 w-4" />
  </button>
</div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default ReadingList;