import { Link } from "react-router";

export default function CourseCard({ course, taskCount, onEdit, onDelete }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="badge text-bg-primary">{course.code}</span>
          <span className="small text-body-secondary">
            {taskCount} {taskCount === 1 ? "task" : "tasks"}
          </span>
        </div>

        <h3 className="h5 card-title mb-1">{course.name}</h3>
        <p className="small text-body-secondary mb-2">{course.instructor}</p>
        <p className="card-text small flex-grow-1">{course.description}</p>

        <div className="d-flex flex-wrap gap-2 mt-2">
          <Link to={`/courses/${course.id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={() => onEdit(course)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => onDelete(course)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
