import {NavLink} from "react-router";

export default function Navbar() {
  return (
    <nav className="navbar bg-body-tertiary mb-4">
      <div className="container">
        <span className="navbar-brand fw-bold">Campus Flow</span>
        <div className="navbar-nav flex-row gap-3">
          <NavLink className="nav-link" to="/" end>
            Dashboard
          </NavLink>
          <NavLink className="nav-link" to="/courses">
            Courses
          </NavLink>
          <NavLink className="nav-link" to="/tasks">
            Tasks
          </NavLink>
          <NavLink className="nav-link" to="/profile">
            Profile
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
