// /courses/:courseId - one course and its tasks
import {Link, useParams} from "react-router";
import {useData} from "../context/Datacontext.jsx";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import StatusSelect from "../components/StatusSelect";
import {statusBadgeClass} from "../utils/statusStyles";
import {formatDueDate, isOverdue} from "../utils/formatDate";

function CourseDetailsPage() {
  const {courseId} = useParams();
  const {courses, tasks, loading, error, editTask} = useData();
  const changeStatus = (id, status) => editTask(id, {status});

  if (loading) return <Loader message="Loading course..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  // URL params are text, so compare as numbers
  const course = courses.find((c) => Number(courseId) === c.id);
  if (!course) {
    return (
      <>
        <ErrorMessage message="This course does not exist." />
        <Link to="/courses">Back to courses</Link>
      </>
    );
  }

  const courseTasks = tasks.filter((t) => t.courseId === course.id);
  const completed = courseTasks.filter((t) => t.status === "Completed").length;
  const progress = courseTasks.length ? Math.round((completed / courseTasks.length) * 100) : 0;

  return (
    <div>
      <Link to="/courses" className="d-inline-block mb-3">
        &larr; Back to courses
      </Link>

      <div className="card mb-4">
        <div className="card-body">
          <span className="badge text-bg-primary mb-2">{course.code}</span>
          <h1 className="h3">{course.name}</h1>
          <p className="mb-1 text-body-secondary">Instructor: {course.instructor}</p>
          <p className="mb-3">{course.description}</p>

          <div className="d-flex justify-content-between small mb-1">
            <span>
              {completed} of {courseTasks.length} tasks completed
            </span>
            <span>{progress}%</span>
          </div>
          <div className="progress" role="progressbar" aria-label="Course progress" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
            <div className="progress-bar" style={{width: `${progress}%`}}></div>
          </div>
        </div>
      </div>

      <h2 className="h5 mb-3">Tasks</h2>
      {courseTasks.length === 0 ? (
        <div className="border rounded p-3 text-body-secondary">This course has no tasks yet.</div>
      ) : (
        <ul className="list-group">
          {courseTasks.map((task) => (
            <li key={task.id} className="list-group-item">
              <div className="row align-items-center g-2">
                <div className="col-md-6">
                  <Link to={`/tasks/${task.id}`} className="fw-semibold text-decoration-none">
                    {task.title}
                  </Link>
                  <div className="small text-body-secondary">
                    Due {formatDueDate(task.dueDate)} · {task.priority} priority
                    {isOverdue(task) && <span className="badge text-bg-danger ms-2">Overdue</span>}
                  </div>
                </div>
                <div className="col-md-3">
                  <span className={`badge ${statusBadgeClass(task.status)}`}>{task.status}</span>
                </div>
                <div className="col-md-3">
                  <StatusSelect task={task} onChange={changeStatus} small />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CourseDetailsPage;
