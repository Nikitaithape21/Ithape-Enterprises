
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Store, UserRound, LockKeyhole, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import '../CSS/Auth.css';

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend authentication will be connected here.
    alert('Customer login API is not connected yet.');
  };

  return (
    <div className="auth-page">
      <div className="auth-brand-panel">
        <Link to="/" className="auth-brand">
          <Store size={30} />
          <span>ITHAPE <strong>ENTERPRISES</strong></span>
        </Link>

        <div className="auth-brand-content">
          <span className="auth-tag">WELCOME BACK</span>
          <h1>Your trusted store, just a login away.</h1>
          <p>
            Explore electrical products, Asian Paints, plumbing supplies
            and agricultural machinery.
          </p>
        </div>

        <p className="auth-brand-footer">
          © 2026 Ithape Enterprises
        </p>
      </div>

      <div className="auth-form-panel">
        <Link to="/" className="auth-back">
          <ArrowLeft size={17} /> Back to Home
        </Link>

        <div className="auth-form-container">
          <div className="auth-heading">
            <span className="auth-icon"><UserRound size={25} /></span>
            <h2>Customer Login</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <label>Mobile Number</label>
            <div className="auth-input-wrap">
              <UserRound size={19} />
              <input
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />
            </div>

            <label>Password</label>
            <div className="auth-input-wrap">
              <LockKeyhole size={19} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <div className="auth-options">
              <label className="remember-label">
                <input type="checkbox" /> Remember me
              </label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <button type="submit" className="auth-submit">
              Login to Account
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/signup">Create Account</Link>
          </p>

          <div className="admin-link">
            Are you the store administrator?
            <Link to="/admin-login"> Admin Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
