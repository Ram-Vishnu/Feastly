// src/components/layout/Navbar.jsx
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Layout.css";
import { useCart } from "../../hooks/useCart.js";
import { useAuth } from "../../hooks/useAuth.js";

function Navbar() {
  const { itemsCount } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-logo">
          <span className="logo-dot" />
          <span className="logo-text">Foodly</span>
        </Link>
      </div>

      <nav className="navbar-center">
        <NavLink to="/" className="navbar-link">
          Home
        </NavLink>
        <NavLink to="/restaurants" className="navbar-link">
          Restaurants
        </NavLink>
        <NavLink to="/orders" className="navbar-link">
          Orders
        </NavLink>
      </nav>

      <div className="navbar-right">
        <button className="navbar-location">
          <span className="navbar-location-pin">📍</span>
          Chennai
        </button>

        {isAuthenticated ? (
          <div className="navbar-profile-wrapper">
            <button
              className="navbar-profile-btn"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <span className="navbar-profile-avatar">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
              <span className="navbar-profile-name">{user?.name}</span>
            </button>

            {showDropdown && (
              <div className="navbar-dropdown">
                <div className="navbar-dropdown-item navbar-dropdown-user">
                  <strong>{user?.name}</strong>
                  <span>{user?.email}</span>
                </div>
                <Link
                  to="/orders"
                  className="navbar-dropdown-item"
                  onClick={() => setShowDropdown(false)}
                >
                  My Orders
                </Link>
                <button
                  className="navbar-dropdown-item navbar-dropdown-logout"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/auth" className="navbar-auth-btn">
            Login
          </Link>
        )}

        <Link to="/cart" className="navbar-cart">
          <span className="navbar-cart-icon">🛒</span>
          {itemsCount > 0 && (
            <span className="navbar-cart-count">{itemsCount}</span>
          )}
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
