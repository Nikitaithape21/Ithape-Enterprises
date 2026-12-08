
import React, { useState } from "react";
import "../CSS/auth.css";

const API_URL = "http://localhost:8080/api/auth";

function Login() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage("");
    setSuccess(false);

    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!password.trim()) {
      setMessage("Please enter your password.");
      return;
    }

    setLoading(true);

    try {
      const result = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobileNumber,
          password,
        }),
      });

      const response = await result.json();

      if (!result.ok) {
        throw new Error(
          response.message || "Invalid mobile number or password."
        );
      }

      if (!response.token) {
        throw new Error("Authentication token was not received.");
      }

      // Store JWT token
      localStorage.setItem("token", response.token);

      // Store logged-in user details
      localStorage.setItem("user", JSON.stringify(response));

      setSuccess(true);
      setMessage("Login successful! Redirecting...");

      // Redirect after successful login
      setTimeout(() => {
        window.location.href = "/my-account";
      }, 700);

    } catch (error) {
      setSuccess(false);
      setMessage(error.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Brand */}
        <div className="login-brand-icon">
          I
        </div>

        <span className="login-welcome-label">
          ITHAPE ENTERPRISES
        </span>

        <h2>Welcome Back!</h2>

        <p className="login-subtitle">
          Login to access your account and explore our products.
        </p>

        {/* Login Form */}
        <form onSubmit={handleLogin}>

          {/* Mobile Number */}
          <div className="login-form-group">
            <label htmlFor="mobileNumber">
              Mobile Number
            </label>

            <input
              id="mobileNumber"
              type="tel"
              value={mobileNumber}
              onChange={(e) =>
                setMobileNumber(
                  e.target.value.replace(/\D/g, "").slice(0, 10)
                )
              }
              placeholder="Enter your 10-digit mobile number"
              maxLength={10}
              autoComplete="tel"
              required
            />
          </div>

          {/* Password */}
          <div className="login-form-group">
            <label htmlFor="password">
              Password
            </label>

            <div className="login-password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="login-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="auth-forgot">
            <a href="/forgot-password">
              Forgot Password?
            </a>
          </div>

          {/* Message */}
          {message && (
            <p
              className={`auth-message ${
                success ? "auth-success" : ""
              }`}
              role="alert"
            >
              {message}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login to Account"}
          </button>

        </form>

        {/* Divider */}
        <div className="login-divider">
          <span>NEW TO ITHAPE ENTERPRISES?</span>
        </div>

        {/* Signup Link */}
        <div className="auth-switch">
          Don't have an account?{" "}
          <a href="/signup">Create Account</a>
        </div>

        {/* Back Home */}
        <div className="auth-back">
          <a href="/">← Back to Home</a>
        </div>

      </div>
    </div>
  );
}

export default Login;
