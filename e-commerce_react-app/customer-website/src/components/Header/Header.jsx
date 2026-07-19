import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import "./Header.css";

function Header({ cartCount }) {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const url = `${import.meta.env.VITE_FRONTEND_BASEURL}`;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="header">
      <div className="header-logo">
        <Link to="/" className="header-link">
          <img src={`${url}/images/logo.png`} className="header-logo-image" />
        </Link>
      </div>

      <div className="header-search">
        <input
          className="search-bar"
          name="search-bar"
          type="text"
          placeholder="Search"
        />
        <button className="search-button">
          <img
            className="search-icon"
            src={`${url}/images/icons/search-icon.png`}
          />
        </button>
      </div>

      <div className="header-links">
        <Link to="/" className="header-link">
          <span className="home-text header-text">Home</span>
        </Link>

        {isAuthenticated && (
          <>
            <Link to="/profile" className="header-link">
              <span className="profile-text header-text">Profile</span>
            </Link>

            <Link to="/orders" className="header-link">
              <span className="orders-text header-text">Orders</span>
            </Link>

            <Link to="/cart" className="header-link">
              <span className="cart-text header-text">
                Cart{" "}
                {cartCount > 0 && (
                  <span className="cart-count-text">{cartCount}</span>
                )}
              </span>
            </Link>

            <Link className="header-link" onClick={handleLogout}>
              <span className="cart-text header-text">Log out</span>
            </Link>
          </>
        )}
        {!isAuthenticated && (
          <>
            <Link to="/login" className="header-link">
              <span className="cart-text header-text">Login</span>
            </Link>

            <Link to="/register" className="header-link">
              <span className="cart-text header-text">Register</span>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Header;
