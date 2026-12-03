import { useEffect, useState } from "react";
import { SLOTS, MIN_VALUE, MAX_VALUE } from "../../helper/constants";
import { getToday } from "../../helper/dateUtils";
import { validateReading } from "../../helper/validateReading";
import getErrorMessage from "../../helper/getErrorMessage";
import { inputClass, labelClass, primaryBtn, ghostBtn, cardClass } from "../../helper/ui";
import ErrorMessage from "./ErrorMessage";

const emptyForm = () => ({ readingDate: getToday(), slot: "morning", value: "" });

const ReadingForm = ({ editing, onSave, onCancel }) => {
  const [form, setForm] = useState(emptyForm());
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // fill the form when a reading is picked for editing
  useEffect(() => {
    if (editing) {
      setForm({
        readingDate: editing.readingDate,
        slot: editing.slot,
        value: String(editing.value),
      });
    } else {
      setForm(emptyForm());
    }
    setError("");
  }, [editing]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const message = validateReading(form);
    if (message) return setError(message);

    setSaving(true);
    try {
      await onSave({ ...form, value: Number(form.value) });
      if (!editing) setForm((f) => ({ ...f, value: "" }));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className={`${cardClass} space-y-5`}>
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          {editing ? "Edit reading" : "Add a reading"}
        </h2>
        <p className="text-sm text-slate-500">Up to 4 readings per day, one per slot.</p>
      </div>

      <ErrorMessage message={error} />

      <div>
        <label className={labelClass} htmlFor="readingDate">Date</label>
        <input
          id="readingDate"
          type="date"
          name="readingDate"
          max={getToday()}
          value={form.readingDate}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="slot">Time slot</label>
        <select id="slot" name="slot" value={form.slot} onChange={handleChange} className={inputClass}>
          {SLOTS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="value">Glucose value (mg/dl)</label>
        <input
          id="value"
          type="number"
          name="value"
          min={MIN_VALUE}
          max={MAX_VALUE}
          placeholder="e.g. 105"
          value={form.value}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div className="flex gap-3">
        <button type="submit" disabled={saving} className={`${primaryBtn} flex-1`}>
          {saving ? "Saving..." : editing ? "Update reading" : "Add reading"}
        </button>
        {editing && (
          <button type="button" onClick={onCancel} className={ghostBtn}>Cancel</button>
        )}
      </div>
    </form>
  );
};

export default ReadingForm;