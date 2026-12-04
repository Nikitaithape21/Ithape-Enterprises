
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import categories from "../data/categories";
import "../CSS/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);

  const activeCategories = categories.filter(
    (category) => category.active
  );

  const closeMenu = () => {
    setMenuOpen(false);
    setCategoryOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* MOBILE MENU BUTTON */}
        <button
          className={`mobile-menu-btn ${menuOpen ? "menu-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* NAVIGATION LINKS */}
        <div className={`navbar-links ${menuOpen ? "active" : ""}`}>

          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
          >
            Home
          </NavLink>

          {/* CATEGORY DROPDOWN */}
          <div
            className={`navbar-dropdown ${
              categoryOpen ? "dropdown-open" : ""
            }`}
            onMouseEnter={() => setCategoryOpen(true)}
            onMouseLeave={() => setCategoryOpen(false)}
          >
            <button
              className="dropdown-toggle"
              onClick={() => setCategoryOpen(!categoryOpen)}
              aria-expanded={categoryOpen}
            >
              Categories
              <span className="dropdown-arrow">⌄</span>
            </button>

            <div className="dropdown-menu">
              <Link to="/categories" onClick={closeMenu}>
                All Categories
              </Link>

              {activeCategories.map((category) => (
                <Link
                  key={category.id}
                  to={`/categories/${category.id}`}
                  onClick={closeMenu}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <NavLink
            to="/products"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/offers"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
          >
            Special Offers
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
          >
            About Us
          </NavLink>

          <NavLink
            to="/contact"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
          >
            Contact
          </NavLink>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
