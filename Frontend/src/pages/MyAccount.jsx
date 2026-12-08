
import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import "../CSS/Account.css";

function MyAccount() {
  const navigate = useNavigate();

  const [user] = useState(() => {
    try {
      const savedUser = JSON.parse(
        localStorage.getItem("user") || "null"
      );

      const token = localStorage.getItem("token");

      return savedUser && token ? savedUser : null;
    } catch {
      return null;
    }
  });

  // Redirect if user is not authenticated
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: "/my-account" }}
      />
    );
  }

  // Get customer details
  const customerName =
    user.fullName ||
    user.name ||
    user.firstName ||
    user.first_name ||
    "Customer";

  const mobileNumber = user.mobileNumber || "";

  const firstLetter = customerName.charAt(0).toUpperCase();

  // Account dashboard cards
  const accountCards = [
    {
      title: "My Profile",
      description: "View and update your personal information.",
      icon: "👤",
      link: "/my-profile",
      action: "Manage Profile",
    },
    {
      title: "My Orders",
      description: "View your purchases and check order details.",
      icon: "📦",
      link: "/my-orders",
      action: "View Orders",
    },
    {
      title: "My Addresses",
      description: "Manage your saved delivery addresses.",
      icon: "📍",
      link: "/addresses",
      action: "Manage Addresses",
    },
    {
      title: "My Wishlist",
      description: "Find your favourite products saved for later.",
      icon: "♡",
      link: "/wishlist",
      action: "View Wishlist",
    },
  ];

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <div className="account-page">
      <div className="account-container">

        {/* WELCOME BANNER */}
        <section className="account-welcome">
          <div className="account-welcome-content">
            <span className="account-welcome-label">
              ITHAPE ENTERPRISES
            </span>

            <h1>Hello, {customerName}!</h1>

            <p>
              Welcome to your personal shopping dashboard.
              Manage your profile, orders and saved addresses
              all in one place.
            </p>

            {mobileNumber && (
              <p className="account-mobile-number">
                Mobile: {mobileNumber}
              </p>
            )}
          </div>

          <div className="account-avatar">
            {firstLetter}
          </div>

          <div className="account-welcome-decoration">
            IE
          </div>
        </section>

        {/* ACCOUNT HEADING */}
        <div className="account-section-heading">
          <div>
            <h2>My Account</h2>
            <p>Manage your Ithape Enterprises account.</p>
          </div>

          <button
            type="button"
            className="account-logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

        {/* ACCOUNT CARDS */}
        <section className="account-dashboard">
          {accountCards.map((card) => (
            <Link
              to={card.link}
              className="account-dashboard-card"
              key={card.title}
            >
              <div className="account-card-top">
                <div className="account-card-icon">
                  {card.icon}
                </div>

                <span className="account-card-arrow">
                  ↗
                </span>
              </div>

              <div className="account-card-content">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>

              <div className="account-card-action">
                {card.action}
                <span>→</span>
              </div>
            </Link>
          ))}
        </section>

        {/* HELP SECTION */}
        <section className="account-help">
          <div className="account-help-icon">
            🎧
          </div>

          <div className="account-help-content">
            <h2>Need Assistance?</h2>

            <p>
              Have questions about your orders, products or account?
              Our team is here to help.
            </p>
          </div>

          <Link to="/contact" className="account-help-btn">
            Contact Us →
          </Link>
        </section>

      </div>
    </div>
  );
}

export default MyAccount;
