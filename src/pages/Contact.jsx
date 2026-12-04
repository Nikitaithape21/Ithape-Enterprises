
import React, { useState } from "react";
import "../CSS/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      mobile: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span>WE ARE HERE TO HELP</span>
        <h1>Contact Us</h1>
        <p>
          Have a question about our products or services?
          We'd be happy to hear from you.
        </p>
      </section>

      <section className="contact-container">
        <div className="contact-information">
          <span className="contact-kicker">GET IN TOUCH</span>
          <h2>Let's Talk</h2>
          <p>
            Contact Ithape Enterprises for product enquiries,
            availability and store information.
          </p>

          <div className="contact-info-card">
            <div className="contact-icon">⌖</div>
            <div>
              <h3>Our Location</h3>
              <p>Pandharwadi Pata, Maharashtra, India</p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">✉</div>
            <div>
              <h3>Email</h3>
              <p>Email address to be added</p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">☎</div>
            <div>
              <h3>Phone</h3>
              <p>Contact number to be added</p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">◷</div>
            <div>
              <h3>Store Enquiries</h3>
              <p>Visit our store for assistance.</p>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Send Us a Message</h2>
          <p>Fill in the details below and tell us how we can help.</p>

          <form onSubmit={handleSubmit}>
            <div className="contact-form-grid">
              <div className="contact-field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-mobile">Mobile Number</label>
                <input
                  id="contact-mobile"
                  type="tel"
                  name="mobile"
                  placeholder="Enter mobile number"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field full-width">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field full-width">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What is your enquiry about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field full-width">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Message →
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;
