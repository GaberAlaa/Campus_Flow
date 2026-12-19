// Dashboard: totals, tasks by status, upcoming deadlines, recent updates, quick links
import {useData} from "../context/Datacontext.jsx";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import StatCard from "../components/Dashboard/StatCard";
import TaskListCard from "../components/Dashboard/TaskListCard";
import QuickLinks from "../components/Dashboard/QuickLinks";

export default function DashboardPage() {
  const {courses, tasks, loading, error} = useData();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  const count = (status) => tasks.filter((t) => t.status === status).length;

  // Unfinished tasks, soonest due date first
  const upcoming = tasks
    .filter((t) => t.status !== "Completed")
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  // Most recently changed first
  const recent = [...tasks].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5);

  return (
    <>
      <h1 className="h3 mb-4">Dashboard</h1>

      <div className="row row-cols-2 row-cols-lg-5 g-3 mb-4">
        <div className="col">
          <StatCard title="Courses" value={courses.length} />
        </div>
        <div className="col">
          <StatCard title="Tasks" value={tasks.length} />
        </div>
        <div className="col">
          <StatCard title="To Do" value={count("To Do")} />
        </div>
        <div className="col">
          <StatCard title="In Progress" value={count("In Progress")} />
        </div>
        <div className="col">
          <StatCard title="Completed" value={count("Completed")} />
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-6">
          <TaskListCard title="Upcoming deadlines" tasks={upcoming} courses={courses} dateField="dueDate" emptyText="Nothing due. Nice work!" />
        </div>
        <div className="col-lg-6">
          <TaskListCard title="Recently updated" tasks={recent} courses={courses} dateField="updatedAt" emptyText="No tasks yet." />
        </div>
      </div>

      <QuickLinks />
    </>
  );
}
