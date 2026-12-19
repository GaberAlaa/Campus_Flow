// Dropdown that changes a task's status.
// onChange(id, status) must return a promise; the task prop is updated only after it succeeds.
import {useEffect, useRef, useState} from "react";
import {STATUSES} from "../utils/statusStyles";

function StatusSelect({task, onChange, small = false}) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const timer = useRef(null);

  // Stop the "saved" timer if the component disappears first
  useEffect(() => () => clearTimeout(timer.current), []);

  async function handleChange(e) {
    setSaving(true);
    setError("");
    setSaved(false);
    clearTimeout(timer.current);
    try {
      await onChange(task.id, e.target.value);
      // Success feedback that fades after two seconds
      setSaved(true);
      timer.current = setTimeout(() => setSaved(false), 2000);
    } catch {
      setError("Could not update the status. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <select
        className={`form-select ${small ? "form-select-sm" : ""}`}
        value={task.status}
        onChange={handleChange}
        disabled={saving}
        aria-label={`Status of ${task.title}`}
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <div className="small mt-1" role="status" aria-live="polite">
        {saving && <span className="text-body-secondary">Saving...</span>}
        {saved && <span className="text-success">Status updated</span>}
      </div>
      {error && <div className="text-danger small" role="alert">{error}</div>}
    </div>
  );
}

export default StatusSelect;
