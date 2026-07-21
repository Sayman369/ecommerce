import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import "./Header.css";

function Header({ cartCount }) {
  const { isAuthenticated, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const url = `${import.meta.env.VITE_FRONTEND_BASEURL}`;

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate("/login");
  };


  return (
    <header className="header">
      <div className="header-brand">
        <Link to="/" className="header-link">
          <img src={`${url}/images/logo.png`} alt="Logo" className="header-logo-image" />
        </Link>
      </div>

      <button 
        className="menu-toggle" 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span className="hamburger"></span>
      </button>

      <nav className={`header-links ${isMenuOpen ? "open" : ""}`}>
        <Link to="/" className="header-link" onClick={() => setIsMenuOpen(false)}>
          <span className="home-text header-text">Home</span>
        </Link>

        {isAuthenticated ? (
          <>
            <Link to="/orders" className="header-link" onClick={() => setIsMenuOpen(false)}>
              <span className="orders-text header-text">Orders</span>
            </Link>

            <Link to="/cart" className="header-link" onClick={() => setIsMenuOpen(false)}>
              <span className="cart-text header-text">
                Cart
                {cartCount > 0 && <span className="cart-count-text"> {cartCount}</span>}
              </span>
            </Link>

            <Link to="/profile" className="header-link" onClick={() => setIsMenuOpen(false)}>
              <span className="profile-text header-text">Profile</span>
            </Link>

            <button className="header-link logout-btn" onClick={handleLogout}>
              <span className="logout-text header-text">Log out</span>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="header-link" onClick={() => setIsMenuOpen(false)}>
              <span className="header-text">Login</span>
            </Link>

            <Link to="/register" className="header-link" onClick={() => setIsMenuOpen(false)}>
              <span className="header-text">Register</span>
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;