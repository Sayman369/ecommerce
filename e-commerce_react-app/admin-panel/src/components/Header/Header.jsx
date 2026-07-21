import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import "./Header.css";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const url = `${import.meta.env.VITE_FRONTEND_BASEURL}`;
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    setIsMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="header">
      <div className="header-logo">
        <Link to="/" className="header-link" onClick={closeMenu}>
          <img
            src={`${url}/images/logo.png`}
            className="header-logo-image"
            alt="Logo"
          />
        </Link>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle navigation menu"
      >
        <span className="hamburger"></span>
      </button>

      <div className={`header-links ${isMenuOpen ? "open" : ""}`}>
        <Link to="/" className="header-link" onClick={closeMenu}>
          <span className="home-text header-text">Home</span>
        </Link>

        <Link to="/products" className="header-link" onClick={closeMenu}>
          <span className="products-text header-text">Products</span>
        </Link>

        <Link to="/categories" className="header-link" onClick={closeMenu}>
          <span className="categories-text header-text">Categories</span>
        </Link>

        <Link to="/orders" className="header-link" onClick={closeMenu}>
          <span className="orders-text header-text">Orders</span>
        </Link>

        {user ? (
          <div className="header-user-zone">
            <span className="header-welcome-text">Welcome, {user.name}</span>
            <button className="header-auth-btn" onClick={handleLogout}>
              Log Out
            </button>
          </div>
        ) : (
          <button
            className="header-auth-btn header-login-btn"
            onClick={() => {
              closeMenu();
              navigate("/login");
            }}
          >
            Log In
          </button>
        )}
      </div>
    </div>
  );
}

export default Header;
