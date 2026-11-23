import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="dashboard-brand">
        <span className="brand-mark">S</span>
        <span>Student<span className="brand-accent">Hub</span></span>
      </Link>

      <div className="nav-links">
        <Link to="/dashboard">Overview</Link>
        <Link to="/students">Students</Link>
        <Link to="/register">Add student</Link>
        <button onClick={handleLogout} className="logout-button">
          Log out
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
