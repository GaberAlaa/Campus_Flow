import { Link } from "react-router";
import StatusSelect from "./StatusSelect";
import { statusBadgeClass } from "../utils/statusStyles";
import { formatDueDate, isOverdue } from "../utils/formatDate";

const priorityClass = {
  Low: "text-bg-success",
  Medium: "text-bg-warning",
  High: "text-bg-danger",
};

export default function TaskCard({
  task,
  course,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <div className="row align-items-center g-3">
          <div className="col-lg-6">
            <div className="d-flex flex-wrap gap-1 mb-2">
              <span className={`badge ${priorityClass[task.priority] || "text-bg-light"}`}>
                {task.priority}
              </span>
              <span className={`badge ${statusBadgeClass(task.status)}`}>
                {task.status}
              </span>
              {isOverdue(task) && (
                <span className="badge text-bg-danger">Overdue</span>
              )}
            </div>

            <h3 className="h5 mb-1">
              <Link to={`/tasks/${task.id}`} className="text-decoration-none">
                {task.title}
              </Link>
            </h3>

            {task.description && (
              <p className="small text-body-secondary mb-2">{task.description}</p>
            )}

            <div className="small text-body-secondary">
              {course ? (
                <Link to={`/courses/${course.id}`} className="text-decoration-none">
                  {course.name}
                </Link>
              ) : (
                "Unknown course"
              )}
              {" · Due "}
              {formatDueDate(task.dueDate)}
            </div>
          </div>

          <div className="col-sm-6 col-lg-3">
            <StatusSelect task={task} onChange={onStatusChange} small />
          </div>

          <div className="col-sm-6 col-lg-3 d-flex flex-wrap justify-content-lg-end gap-2">
            <Link to={`/tasks/${task.id}`} className="btn btn-primary btn-sm">
              Details
            </Link>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={() => onEdit(task)}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={() => onDelete(task)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
