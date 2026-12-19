// Status values and their Bootstrap badge colors (spelled exactly as in the data model)
export const STATUSES = ["To Do", "In Progress", "Completed"];

export const statusBadgeClass = (status) =>
  ({"To Do": "text-bg-secondary", "In Progress": "text-bg-primary", Completed: "text-bg-success"})[status] ||
  "text-bg-light";
