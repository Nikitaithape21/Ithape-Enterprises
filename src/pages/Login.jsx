
import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "../CSS/Auth.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    mobileNumber: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!formData.password.trim()) {
      setMessage("Please enter your password.");
      return;
    }

    try {
      const registeredUsers = JSON.parse(
        localStorage.getItem("ithape_registered_users") || "[]"
      );

      const existingUser = registeredUsers.find(
        (user) =>
          user.mobileNumber === formData.mobileNumber &&
          user.password === formData.password
      );

      if (!existingUser) {
        setMessage("Invalid mobile number or password. Please try again.");
        return;
      }

      const userData = {
        firstName: existingUser.firstName,
        lastName: existingUser.lastName,
        name: existingUser.firstName,
        fullName: `${existingUser.firstName} ${existingUser.lastName}`.trim(),
        mobileNumber: existingUser.mobileNumber,
      };

      localStorage.setItem("user", JSON.stringify(userData));

      const redirectTo = location.state?.from || "/my-account";

      navigate(redirectTo, { replace: true });
    } catch (err) {
      setMessage("Unable to login. Please try again.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="login-brand-icon">IE</div>

        <span className="login-welcome-label">
          ITHAPE ENTERPRISES
        </span>

        <h2>Welcome Back!</h2>

        <p className="login-subtitle">
          Sign in to access your account and continue shopping.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="login-form-group">
            <label htmlFor="mobileNumber">Mobile Number</label>

            <input
              id="mobileNumber"
              type="tel"
              name="mobileNumber"
              placeholder="Enter your 10-digit mobile number"
              value={formData.mobileNumber}
              onChange={handleChange}
              maxLength="10"
              autoComplete="tel"
              required
            />
          </div>

          <div className="login-form-group">
            <label htmlFor="password">Password</label>

            <div className="login-password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="login-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="auth-forgot">
            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </div>

          {message && (
            <p className="auth-message">{message}</p>
          )}

          <button type="submit" className="auth-submit">
            Login to Your Account →
          </button>
        </form>

        <div className="login-divider">
          <span>NEW TO ITHAPE ENTERPRISES?</span>
        </div>

        <p className="auth-switch">
          Don't have an account?{" "}
          <Link to="/signup">Create Account</Link>
        </p>

        <button
          type="button"
          className="auth-back"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

export default Login;
