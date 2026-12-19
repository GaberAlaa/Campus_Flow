import {NavLink} from "react-router";
import {useTheme} from "../context/ThemeContext";

export default function Navbar() {
  const {theme, toggleTheme} = useTheme();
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
          <button className="btn btn-outline-secondary btn-sm" onClick={toggleTheme}>
            {theme === "light" ? "Dark mode" : "Light mode"}
          </button>
        </div>
      </div>
    </nav>
  );
}
