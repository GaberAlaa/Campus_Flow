// Colored label for a task status
const COLORS = {
  "To Do": "bg-secondary",
  "In Progress": "bg-warning text-dark",
  Completed: "bg-success",
};

export default function StatusBadge({status}) {
  return <span className={`badge ${COLORS[status] || "bg-secondary"}`}>{status}</span>;
}
