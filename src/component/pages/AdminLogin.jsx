
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Store, ShieldCheck, LockKeyhole,
  Eye, EyeOff, ArrowLeft
} from 'lucide-react';
import '../CSS/Auth.css';

function AdminLogin() {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Admin authentication must be verified by the backend.
    alert('Admin login API is not connected yet.');
  };

  return (
    <div className="auth-page admin-auth-page">
      <div className="auth-brand-panel">
        <Link to="/" className="auth-brand">
          <Store size={30} />
          <span>ITHAPE <strong>ENTERPRISES</strong></span>
        </Link>

        <div className="auth-brand-content">
          <span className="auth-tag">ADMINISTRATION PORTAL</span>
          <h1>Manage your store from one place.</h1>
          <p>
            Access your store administration dashboard to manage
            products, orders, customers and offers.
          </p>
        </div>

        <p className="auth-brand-footer">
          Authorized administrators only
        </p>
      </div>

      <div className="auth-form-panel">
        <Link to="/" className="auth-back">
          <ArrowLeft size={17} /> Back to Home
        </Link>

        <div className="auth-form-container">
          <div className="auth-heading">
            <span className="auth-icon"><ShieldCheck size={27} /></span>
            <h2>Admin Login</h2>
            <p>Sign in to access store administration.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <label>Admin Mobile Number</label>
            <div className="auth-input-wrap">
              <ShieldCheck size={19} />
              <input
                type="tel"
                placeholder="Enter admin mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />
            </div>

            <label>Admin Password</label>
            <div className="auth-input-wrap">
              <LockKeyhole size={19} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <button type="submit" className="auth-submit">
              Login as Admin
            </button>
          </form>

          <div className="admin-security-note">
            <ShieldCheck size={17} />
            This portal is restricted to authorized administrators.
          </div>

          <p className="auth-switch">
            Customer account? <Link to="/login">Customer Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
