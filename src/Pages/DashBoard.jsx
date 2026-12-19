import {useEffect, useState} from "react";
import StatCard from "../components/StatCard";
import {getCourses} from "../api/courses";
export default function DashboardPage() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getCourses().then((data) => setCourses(data));
  }, []);
  return (
    <>
      <h1 className="h3 mb-4">Dashboard</h1>
      <div className="row g-3">
        <div className="col-12 col-sm-6 col-lg-3">
          <StatCard title="Courses" value={5} />
        </div>
        <div>
          <StatCard title="Courses" value={courses.length} />
        </div>
      </div>
    </>
  );
}
