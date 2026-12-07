
import React from "react";
import { Link } from "react-router-dom";
import "../CSS/About.css";

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <span>WELCOME TO ITHAPE ENTERPRISES</span>
        <h1>Quality Products. Trusted Service.</h1>
        <p>
          Your local destination for electronics, paints,
          water pumps, motors and agricultural products.
        </p>
      </section>

      <section className="about-content">
        <div>
          <h2>Who We Are</h2>
          <p>
            Ithape Enterprises is a multi-category retail store
            focused on providing useful products for homes,
            businesses and agricultural needs.
          </p>
          <p>
            We aim to make shopping convenient by bringing
            different product categories together in one place.
          </p>
          <Link to="/categories" className="about-button">
            Explore Categories
          </Link>
        </div>
      </section>

      <section className="about-values">
        <div>
          <h3>Quality</h3>
          <p>Products selected to meet everyday requirements.</p>
        </div>
        <div>
          <h3>Value</h3>
          <p>Practical choices at competitive prices.</p>
        </div>
        <div>
          <h3>Customer Support</h3>
          <p>Helpful assistance when choosing products.</p>
        </div>
      </section>
    </div>
  );
};

export default About;
