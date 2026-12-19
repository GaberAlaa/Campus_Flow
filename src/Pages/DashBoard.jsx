// Dashboard; the numbers are fixed for now and will come from DataContext later
import StatCard from "../components/StatCard";
export default function DashboardPage() {
  return (
    <>
      <h1 className="h3 mb-4">Dashboard</h1>
      <div className="row g-3">
        <div className="col-12 col-sm-6 col-lg-3">
          <StatCard title="Courses" value={5} />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <StatCard title="Tasks" value={12} />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <StatCard title="In Progress" value={2} />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <StatCard title="Completed" value={3} />
        </div>
      </div>
    </>
  );
}
