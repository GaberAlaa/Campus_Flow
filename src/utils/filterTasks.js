// Combined search, filter, and sort helper for tasks
export const PRIORITIES = ["Low", "Medium", "High"];

const PRIORITY_ORDER = { Low: 1, Medium: 2, High: 3 };

export function filterTasks(
  tasks,
  { search = "", status = "", priority = "", courseId = "", sortBy = "dueDate-asc" } = {}
) {
  const query = search.trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    if (query && !task.title.toLowerCase().includes(query)) return false;
    if (status && task.status !== status) return false;
    if (priority && task.priority !== priority) return false;
    if (courseId && Number(task.courseId) !== Number(courseId)) return false;
    return true;
  });

  return filtered.sort((a, b) => {
    if (sortBy === "dueDate-desc") {
      return b.dueDate.localeCompare(a.dueDate);
    }
    if (sortBy === "priority-desc") {
      return (PRIORITY_ORDER[b.priority] || 0) - (PRIORITY_ORDER[a.priority] || 0);
    }
    if (sortBy === "priority-asc") {
      return (PRIORITY_ORDER[a.priority] || 0) - (PRIORITY_ORDER[b.priority] || 0);
    }
    // Default: soonest due date first
    return a.dueDate.localeCompare(b.dueDate);
  });
}
