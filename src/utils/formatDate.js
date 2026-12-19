// "2026-12-15" -> readable date, built as local time so the day never shifts
export const formatDueDate = (dueDate) =>
  new Date(`${dueDate}T00:00:00`).toLocaleDateString(undefined, {year: "numeric", month: "short", day: "numeric"});

export const formatDateTime = (iso) => new Date(iso).toLocaleString();

// A task is overdue when its due date is before today and it is not completed
export function isOverdue(task) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return task.status !== "Completed" && new Date(`${task.dueDate}T00:00:00`) < today;
}
