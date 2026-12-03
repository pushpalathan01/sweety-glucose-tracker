import { useCallback, useEffect, useState } from "react";
import {
  getReadings,
  createReading,
  updateReading,
  deleteReading,
} from "../api/readingApi";
import getErrorMessage from "../helper/getErrorMessage";
import { SLOT_LABELS } from "../helper/constants";
import { formatDate } from "../helper/dateUtils";
import { ghostBtn } from "../helper/ui";
import ReadingForm from "./components/ReadingForm";
import ReadingList from "./components/ReadingList";
import ErrorMessage from "./components/ErrorMessage";

const Readings = () => {
  const [readings, setReadings] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);

  const loadReadings = useCallback(async () => {
    try {
      const { data } = await getReadings(page, 20);
      setReadings(data.readings);
      setTotalPages(data.pagination.totalPages || 1);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    loadReadings();
  }, [loadReadings]);

  // the form shows API errors itself, so this just throws them back
  const handleSave = async (payload) => {
    if (editing) await updateReading(editing.id, payload);
    else await createReading(payload);

    setEditing(null);
    if (!editing && page !== 1) setPage(1);
    else await loadReadings();
  };

  const handleDelete = async (reading) => {
    const ok = window.confirm(
      `Delete the ${SLOT_LABELS[reading.slot]} reading on ${formatDate(reading.readingDate)}?`
    );
    if (!ok) return;

    try {
      await deleteReading(reading.id);
      if (editing?.id === reading.id) setEditing(null);
      if (readings.length === 1 && page > 1) setPage(page - 1);
      else await loadReadings();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <ReadingForm editing={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
      </div>

      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Your readings</h1>
        <ErrorMessage message={error} />
        <ReadingList
          readings={readings}
          loading={loading}
          editingId={editing?.id}
          onEdit={(r) => {
            setEditing(r);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onDelete={handleDelete}
        />

        {totalPages > 1 && (
          <div className="flex items-center justify-between">
            <button className={ghostBtn} disabled={page === 1} onClick={() => setPage(page - 1)}>
              Previous
            </button>
            <span className="text-sm text-slate-500">Page {page} of {totalPages}</span>
            <button className={ghostBtn} disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Readings;