
import React, { useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";

import "../CSS/Header.css";

function Header() {
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  return (
    <header className="main-header">

      {/* Announcement Bar */}
      <div className="header-announcement">
        <p>
          Welcome to Ithape Enterprises!
          <span> Quality Products at Great Prices</span>
        </p>
      </div>

      {/* Main Header */}
      <div className="header-main">

        {/* Logo */}
        <Link to="/" className="header-logo">
          <div className="logo-symbol">
            IE
          </div>

          <div className="logo-text">
            <h2>
              Ithape <span>Enterprises</span>
            </h2>
            <p>EVERYTHING YOU NEED</p>
          </div>
        </Link>

        {/* Desktop Search */}
        <div className="header-search">
          <SearchBar />
        </div>

        {/* Header Actions */}
        <div className="header-actions">

          {/* Mobile Search */}
          <button
            className="header-search-mobile"
            onClick={() => setShowMobileSearch(!showMobileSearch)}
            aria-label="Toggle search"
          >
            <span>⌕</span>
          </button>

          {/* Account */}
          <Link to="/my-account" className="header-action">
            <span className="header-action-icon">♙</span>
            <span className="header-action-text">
              <small>Welcome</small>
              <strong>My Account</strong>
            </span>
          </Link>

          {/* Wishlist */}
          <Link to="/wishlist" className="header-action">
            <span className="header-action-icon">♡</span>
            <span className="header-action-text">
              <small>Your</small>
              <strong>Wishlist</strong>
            </span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="header-action">
            <span className="header-action-icon">🛒</span>
            <span className="header-action-text">
              <small>Your</small>
              <strong>Cart</strong>
            </span>
          </Link>

        </div>
      </div>

      {/* Mobile Search Panel */}
      {showMobileSearch && (
        <div className="mobile-search-panel">
          <SearchBar />
        </div>
      )}

    </header>
  );
}

export default Header;
