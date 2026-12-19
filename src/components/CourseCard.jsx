import { Link } from "react-router";

export default function CourseCard({ course, taskCount, onEdit, onDelete }) {
  return (
    <div className="course-card">
      <div className="course-card-header">
        <span className="course-code">{course.code}</span>
        <span className="course-task-count">{taskCount} tasks</span>
      </div>

      <h3>{course.name}</h3>
      <p className="course-instructor">{course.instructor}</p>
      <p className="course-description">{course.description}</p>

      <div className="course-card-actions">
        <Link to={`/courses/${course.id}`} className="btn-details">
          View Details
        </Link>
        <button type="button" onClick={() => onEdit(course)}>
          Edit
        </button>
        <button type="button" onClick={() => onDelete(course)}>
          Delete
        </button>
      </div>
    </div>
  );
}
