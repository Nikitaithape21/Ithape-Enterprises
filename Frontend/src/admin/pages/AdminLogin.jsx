
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../CSS/AdminLogin.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function AdminLogin() {
  const navigate = useNavigate();

  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();
    setMessage("");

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
      const response = await fetch(
        `${API_BASE_URL}/api/admin/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            mobileNumber,
            password,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Invalid administrator credentials."
        );
      }

      if (data.role?.toUpperCase() !== "ADMIN") {
        throw new Error("Access denied. Administrator account required.");
      }

      if (!data.token) {
        throw new Error("Authentication token was not received.");
      }

      // Clear development preview mode
      localStorage.removeItem("adminPreview");

      // Store administrator authentication details
      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminName", data.fullName || "Administrator");
      localStorage.setItem("adminUser", JSON.stringify(data));

      navigate("/admin", { replace: true });

    } catch (error) {
      setMessage(
        error.message || "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handlePreview = () => {
    if (!import.meta.env.DEV) {
      return;
    }

    localStorage.setItem("adminPreview", "true");
    localStorage.setItem("adminName", "Preview Administrator");

    navigate("/admin");
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <div className="admin-login-logo">IE</div>
          <span>ITHAPE ENTERPRISES</span>
        </div>

        <div className="admin-login-heading">
          <span className="admin-login-label">ADMINISTRATION</span>
          <h1>Admin Login</h1>
          <p>
            Sign in to manage your store, products, orders and inventory.
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="admin-login-field">
            <label htmlFor="adminMobile">Mobile Number</label>

            <input
              id="adminMobile"
              type="tel"
              value={mobileNumber}
              onChange={(event) =>
                setMobileNumber(
                  event.target.value.replace(/\D/g, "").slice(0, 10)
                )
              }
              placeholder="Enter administrator mobile number"
              maxLength={10}
              autoComplete="username"
              required
            />
          </div>

          <div className="admin-login-field">
            <label htmlFor="adminPassword">Password</label>

            <div className="admin-login-password">
              <input
                id="adminPassword"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>

          {message && (
            <div className="admin-login-message" role="alert">
              {message}
            </div>
          )}

          <button
            type="submit"
            className="admin-login-submit"
            disabled={loading}
          >
            {loading ? "Please wait..." : "Sign In to Admin Panel"}
          </button>
        </form>

        {import.meta.env.DEV && (
          <div className="admin-preview-section">
            <div className="admin-preview-divider">
              <span>DEVELOPMENT MODE</span>
            </div>

            <button
              type="button"
              className="admin-preview-button"
              onClick={handlePreview}
            >
              Preview Admin Panel
            </button>

            <p>
              Temporary UI preview. No real administrator authentication
              is performed.
            </p>
          </div>
        )}

        <div className="admin-login-security">
          <span>🔒</span>
          Authorized administrator access only
        </div>

        <button
          type="button"
          className="admin-login-back"
          onClick={() => navigate("/")}
        >
          ← Back to Store
        </button>
      </div>

      <div className="admin-login-footer">
        © {new Date().getFullYear()} Ithape Enterprises. All rights reserved.
      </div>
    </div>
  );
}

export default AdminLogin;
