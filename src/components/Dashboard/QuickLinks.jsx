// Buttons that lead to the main sections of the app
import {Link} from "react-router";

export default function QuickLinks() {
  return (
    <div className="d-flex flex-wrap gap-2">
      <Link to="/courses" className="btn btn-outline-primary">
        Courses
      </Link>
      <Link to="/tasks" className="btn btn-outline-primary">
        Tasks
      </Link>
      <Link to="/profile" className="btn btn-outline-primary">
        Profile
      </Link>
    </div>
  );
}
