
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../CSS/Auth.css";

function ForgotPassword() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setMessage(
      "Your mobile number has been submitted. OTP verification will be available after backend integration."
    );
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo">IE</div>
          <h2>Forgot Password?</h2>
          <p>
            Enter your registered mobile number to begin the
            password recovery process.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="mobileNumber">Registered Mobile Number</label>

            <input
              id="mobileNumber"
              type="tel"
              placeholder="Enter your 10-digit mobile number"
              value={mobileNumber}
              onChange={(e) => {
                setMobileNumber(e.target.value);
                setError("");
                setMessage("");
              }}
              maxLength={10}
              required
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          {message && (
            <p className="auth-success">{message}</p>
          )}

          <button type="submit" className="auth-submit">
            Continue
          </button>
        </form>

        <div className="auth-switch">
          Remember your password? <Link to="/login">Login</Link>
        </div>

        <div className="auth-back">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
