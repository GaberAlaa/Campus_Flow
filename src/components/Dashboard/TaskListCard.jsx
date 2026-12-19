// A card listing tasks; used for "Upcoming deadlines" and "Recently updated".
// dateField says which date to show: 'dueDate' or 'updatedAt'.
import {Link} from "react-router";
import StatusBadge from "../StatusBadge";

export default function TaskListCard({title, tasks, courses, dateField, emptyText}) {
  const today = new Date().toISOString().slice(0, 10);
  const courseName = (id) => courses.find((c) => c.id === id)?.name ?? "Unknown course";

  return (
    <div className="card shadow-sm h-100">
      <div className="card-header fw-semibold">{title}</div>

      {tasks.length === 0 ? (
        <div className="card-body text-body-secondary">{emptyText}</div>
      ) : (
        <ul className="list-group list-group-flush">
          {tasks.map((task) => {
            const date = task[dateField].slice(0, 10);
            const overdue = dateField === "dueDate" && date < today;

            return (
              <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <Link to={`/tasks/${task.id}`} className="fw-medium text-decoration-none">
                    {task.title}
                  </Link>
                  <div className="small text-body-secondary">{courseName(task.courseId)}</div>
                </div>
                <div className="text-end">
                  <StatusBadge status={task.status} />
                  <div className={`small ${overdue ? "text-danger" : "text-body-secondary"}`}>
                    {overdue ? "Overdue: " : ""}
                    {date}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
