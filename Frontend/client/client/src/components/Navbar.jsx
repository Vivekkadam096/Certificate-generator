import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const navigate = useNavigate();

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const closeMenu = () => {
    setOpenMenu(null);
  };

  const go = (path) => {
    navigate(path);
    closeMenu();
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">VK-Certificate System</Link>
      </div>

      <ul className="nav-menu">
        <li><Link to="/">Home</Link></li>

        {/* VERIFY */}
        <li className="dropdown">
          <span onClick={() => toggleMenu("verify")}>
            Verify ▾
          </span>

          {openMenu === "verify" && (
            <div className="dropdown-content">
              <div className="dropdown-header">
                <span>Verify Certificate</span>
                <button onClick={closeMenu}>✕</button>
              </div>

              <button onClick={() => go("/verify")}>
                Go to Verification Page
              </button>
            </div>
          )}
        </li>

        {/* ADMIN */}
        <li className="dropdown">
          <span onClick={() => toggleMenu("admin")}>
            Admin ▾
          </span>

          {openMenu === "admin" && (
            <div className="dropdown-content">
              <div className="dropdown-header">
                <span>Admin Panel</span>
                <button onClick={closeMenu}>✕</button>
              </div>

              {/* ✅ FIXED PATHS */}
              <button onClick={() => go("/admin/login")}>
                Admin Login
              </button>
              <button onClick={() => go("/admin/dashboard")}>
                Dashboard
              </button>
            </div>
          )}
        </li>

        {/* STUDENT */}
        <li className="dropdown">
          <span onClick={() => toggleMenu("student")}>
            Student ▾
          </span>

          {openMenu === "student" && (
            <div className="dropdown-content">
              <div className="dropdown-header">
                <span>Student Panel</span>
                <button onClick={closeMenu}>✕</button>
              </div>

              {/* ✅ FIXED PATHS */}
              <button onClick={() => go("/student/login")}>
                Student Login
              </button>
              <button onClick={() => go("/student/dashboard")}>
                Dashboard
              </button>
            </div>
          )}
        </li>

        <li><Link to="/about">About</Link></li>
        <li><Link to="/reviews">Reviews</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/terms">T&C</Link></li>
      </ul>
    </nav>
  );
}