import { SLOT_LABELS } from "../../helper/constants";
import { formatDate } from "../../helper/dateUtils";
import { getStatus } from "../../helper/glucose";
import { cardClass } from "../../helper/ui";

const Stat = ({ label, value, unit }) => (
  <div className="rounded-xl bg-slate-50 px-4 py-3">
    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
    <p className="mt-1 text-2xl font-bold text-slate-900">
      {value}
      {unit && <span className="ml-1 text-xs font-normal text-slate-400">{unit}</span>}
    </p>
  </div>
);

const rangeText = ({ from, to }) =>
  from === to ? formatDate(from) : `${formatDate(from)} – ${formatDate(to)}`;

const ReportCard = ({ title, report, showReadings = false }) => {
  const isEmpty = !report || report.count === 0;

  return (
    <section className={cardClass}>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {report && <p className="text-sm text-slate-500">{rangeText(report.range)}</p>}
      </div>

      {isEmpty ? (
        <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center">
          <p className="text-3xl">📭</p>
          <p className="mt-2 font-medium text-slate-700">No readings for this period yet</p>
          <p className="text-sm text-slate-500">Add one on the Readings page.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Highest" value={report.highest} unit="mg/dl" />
            <Stat label="Lowest" value={report.lowest} unit="mg/dl" />
            <Stat label="Average" value={report.average.toFixed(1)} unit="mg/dl" />
            <Stat label="Readings" value={report.count} />
          </div>

          {showReadings && (
            <ul className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100">
              {report.readings.map((r) => {
                const status = getStatus(r.value);
                return (
                  <li key={r.id} className="flex items-center justify-between px-4 py-2.5 text-sm">
                    <span className="text-slate-600">{SLOT_LABELS[r.slot]}</span>
                    <span className="flex items-center gap-3">
                      <span className="font-semibold text-slate-900">{r.value} mg/dl</span>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${status.classes}`}>
                        {status.label}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </section>
  );
};

export default ReportCard;