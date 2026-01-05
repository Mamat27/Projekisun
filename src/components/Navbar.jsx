import { Link } from "react-router-dom";
import { getUser, logout } from "../utils/auth";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const user = getUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">TicketCuyy</Link>
      </div>

      <ul className="navbar-menu">
        <li>
          <Link to="/">Home</Link>
        </li>

        {/* 🔥 INI KUNCINYA */}
        {user && (
          <li>
            <Link to="/dashboard">Dashboard</Link>
          </li>
        )}

        {!user ? (
          <li>
            <Link to="/login" className="btn-login">Login</Link>
          </li>
        ) : (
          <li>
            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
