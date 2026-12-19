// Shown when no route matches the URL
import {Link} from "react-router";

export default function NotFound() {
  return (
    <div className="text-center py-5">
      <p className="lead">This page doesn't exist.</p>
      <Link to="/" className="btn btn-primary">
        Back to Dashboard
      </Link>
    </div>
  );
}
