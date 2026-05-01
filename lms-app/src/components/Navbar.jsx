import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="logo">
        LMS
      </Link>

      <div className="nav-links">
        {user && <Link to="/dashboard">Dashboard</Link>}

        {(user?.role === "TEACHER" || user?.role === "STUDENT") && (
          <Link to="/courses">Courses</Link>
        )}

        {user && <Link to="/grades">Grades</Link>}

        {user?.role === "ADMIN" && <Link to="/admin/users">Users</Link>}

        {user && <Link to="/profile">Profile</Link>}

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <button onClick={handleLogout}>Logout</button>
        )}
      </div>
    </nav>
  );
}