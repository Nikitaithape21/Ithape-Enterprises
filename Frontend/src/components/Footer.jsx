
import React from "react";
import { Link } from "react-router-dom";
import "../CSS/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section footer-about">
          <h2 className="footer-logo">
            ITHAPE <span>ENTERPRISES</span>
          </h2>

          <p>
            Your trusted destination for quality electronics, paints,
            water pumps, motors and agricultural products.
          </p>

          <p className="footer-address">
            <strong>Address:</strong> Pandharwadi Pata, Maharashtra, India
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/offers">Special Offers</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Customer Support</h3>
          <ul>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/my-account">My Account</Link></li>
            <li><Link to="/my-orders">My Orders</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
          </ul>
        </div>

        <div className="footer-section footer-contact">
          <h3>Get In Touch</h3>
          <p>Visit our store for quality products and reliable service.</p>

          <div className="footer-social">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://wa.me/" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Ithape Enterprises. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
