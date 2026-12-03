import { useEffect, useState } from "react";
import { getReports } from "../api/reportApi";
import { getReadings } from "../api/readingApi";
import getErrorMessage from "../helper/getErrorMessage";
import { getToday } from "../helper/dateUtils";
import { inputClass, labelClass } from "../helper/ui";
import ReportCard from "./components/ReportCard";
import GlucoseChart from "./components/GlucoseChart";
import ErrorMessage from "./components/ErrorMessage";

const Reports = () => {
  const [date, setDate] = useState(getToday());
  const [report, setReport] = useState(null);
  const [monthReadings, setMonthReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await getReports(date);
        // chart data: this month's readings, up to the selected date
        const res = await getReadings(1, 100);
        if (ignore) return;

        const { from, to } = data.monthToDate.range;
        setReport(data);
        setMonthReadings(
          res.data.readings.filter((r) => r.readingDate >= from && r.readingDate <= to)
        );
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err));
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [date]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
          <p className="text-sm text-slate-500">Pick a date to see its daily, month-to-date and previous month reports.</p>
        </div>
        <div>
          <label className={labelClass} htmlFor="reportDate">Selected date</label>
          <input
            id="reportDate"
            type="date"
            max={getToday()}
            value={date}
            onChange={(e) => e.target.value && setDate(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <ErrorMessage message={error} />

      {loading && !report ? (
        <p className="text-sm text-slate-500">Loading reports...</p>
      ) : (
        report && (
          <div className={loading ? "space-y-6 opacity-60 transition" : "space-y-6 transition"}>
            <ReportCard title="Daily report" report={report.daily} showReadings />
            <div className="grid gap-6 md:grid-cols-2">
              <ReportCard title="Month to date" report={report.monthToDate} />
              <ReportCard title="Previous month" report={report.monthly} />
            </div>
            <GlucoseChart readings={monthReadings} />
          </div>
        )
      )}
    </div>
  );
};

export default Reports;