
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../CSS/Account.css";

function MyAccount() {
  const [user, setUser] = useState({});

  useEffect(() => {
    const savedUser = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    setUser(savedUser);
  }, []);

  const customerName =
    user.firstName ||
    user.first_name ||
    user.name ||
    user.fullName ||
    "Customer";

  const firstLetter = customerName.charAt(0).toUpperCase();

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

  return (
    <div className="account-page">
      <div className="account-container">

        {/* WELCOME BANNER */}
        <section className="account-welcome">

          <div className="account-welcome-content">
            <span className="account-welcome-label">
              ITHAPE ENTERPRISES
            </span>

            <h1>
              Hello, {customerName}!
            </h1>

            <p>
              Welcome to your personal shopping dashboard.
              Manage your profile, orders and saved addresses
              all in one place.
            </p>
          </div>

          <div className="account-avatar">
            {firstLetter}
          </div>

          <div className="account-welcome-decoration">
            IE
          </div>

        </section>

        {/* DASHBOARD HEADING */}
        <div className="account-section-heading">
          <div>
            <h2>My Account</h2>
            <p>Manage your Ithape Enterprises account.</p>
          </div>
        </div>

        {/* ACCOUNT DASHBOARD */}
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

        {/* ASSISTANCE SECTION */}
        <section className="account-help">

          <div className="account-help-icon">
            <span>🎧</span>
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
