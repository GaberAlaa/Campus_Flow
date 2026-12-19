// /tasks/:taskId - one task with all its details and a status control
import {Link, useParams} from "react-router";
import {useData} from "../context/Datacontext.jsx";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import StatusSelect from "../components/StatusSelect";
import {statusBadgeClass} from "../utils/statusStyles";
import {formatDateTime, formatDueDate, isOverdue} from "../utils/formatDate";

const priorityClass = {Low: "text-bg-success", Medium: "text-bg-warning", High: "text-bg-danger"};

function TaskDetailsPage() {
  const {taskId} = useParams();
  const {courses, tasks, loading, error, editTask} = useData();
  const changeStatus = (id, status) => editTask(id, {status});

  if (loading) return <Loader message="Loading task..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  // URL params are text, so compare as numbers
  const task = tasks.find((t) => Number(taskId) === t.id);
  if (!task) {
    return (
      <>
        <ErrorMessage message="This task does not exist." />
        <Link to="/tasks">Back to tasks</Link>
      </>
    );
  }

  const course = courses.find((c) => c.id === task.courseId);

  return (
    <div>
      <Link to="/tasks" className="d-inline-block mb-3">
        &larr; Back to tasks
      </Link>

      <div className="card">
        <div className="card-body">
          <div className="mb-2">
            <span className={`badge me-2 ${priorityClass[task.priority] || "text-bg-light"}`}>{task.priority} priority</span>
            <span className={`badge ${statusBadgeClass(task.status)}`}>{task.status}</span>
            {isOverdue(task) && <span className="badge text-bg-danger ms-2">Overdue</span>}
          </div>

          <h1 className="h3">{task.title}</h1>
          <p>{task.description}</p>

          <dl className="row mb-4">
            <dt className="col-sm-3">Course</dt>
            <dd className="col-sm-9">{course ? <Link to={`/courses/${course.id}`}>{course.name}</Link> : "Unknown course"}</dd>
            <dt className="col-sm-3">Due date</dt>
            <dd className="col-sm-9">{formatDueDate(task.dueDate)}</dd>
            <dt className="col-sm-3">Last updated</dt>
            <dd className="col-sm-9">{formatDateTime(task.updatedAt)}</dd>
          </dl>

          <div className="form-label fw-semibold">Change status</div>
          <div style={{maxWidth: 260}}>
            <StatusSelect task={task} onChange={changeStatus} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskDetailsPage;
