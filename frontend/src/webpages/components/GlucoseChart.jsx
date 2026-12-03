import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import { SLOTS, SLOT_LABELS } from "../../helper/constants";
import { formatShort } from "../../helper/dateUtils";
import { cardClass } from "../../helper/ui";

const slotOrder = SLOTS.map((s) => s.value);

const GlucoseChart = ({ readings }) => {
  const data = [...readings]
    .sort(
      (a, b) =>
        a.readingDate.localeCompare(b.readingDate) ||
        slotOrder.indexOf(a.slot) - slotOrder.indexOf(b.slot)
    )
    .map((r) => ({
      label: `${formatShort(r.readingDate)} · ${SLOT_LABELS[r.slot]}`,
      day: formatShort(r.readingDate),
      value: r.value,
    }));

  return (
    <section className={cardClass}>
      <h2 className="text-lg font-semibold text-slate-900">This month's readings</h2>
      <p className="mb-4 text-sm text-slate-500">Dashed lines mark 70 and 180 mg/dl.</p>

      {data.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">Nothing to chart yet.</p>
      ) : (
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} minTickGap={24} />
              <YAxis tick={{ fontSize: 12 }} domain={["dataMin - 20", "dataMax + 20"]} />
              <Tooltip labelFormatter={(_, p) => p[0]?.payload.label} />
              <ReferenceLine y={70} stroke="#f43f5e" strokeDasharray="4 4" />
              <ReferenceLine y={180} stroke="#f59e0b" strokeDasharray="4 4" />
              <Line type="monotone" dataKey="value" stroke="#0d9488" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
};

export default GlucoseChart;