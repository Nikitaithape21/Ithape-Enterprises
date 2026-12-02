
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Store, UserRound, Phone, LockKeyhole,
  Eye, EyeOff, ArrowLeft
} from 'lucide-react';
import '../CSS/Auth.css';

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    // Backend registration will be connected here.
    alert('Customer registration API is not connected yet.');
  };

  return (
    <div className="auth-page">
      <div className="auth-brand-panel">
        <Link to="/" className="auth-brand">
          <Store size={30} />
          <span>ITHAPE <strong>ENTERPRISES</strong></span>
        </Link>

        <div className="auth-brand-content">
          <span className="auth-tag">JOIN OUR STORE</span>
          <h1>Create your account and shop with confidence.</h1>
          <p>
            Get access to our range of electrical, painting,
            plumbing and agricultural products.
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
            <h2>Create Account</h2>
            <p>Fill in your details to register.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="auth-two-columns">
              <div>
                <label>First Name</label>
                <div className="auth-input-wrap">
                  <UserRound size={18} />
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label>Last Name</label>
                <div className="auth-input-wrap">
                  <UserRound size={18} />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <label>Mobile Number</label>
            <div className="auth-input-wrap">
              <Phone size={19} />
              <input
                type="tel"
                name="mobile"
                placeholder="Enter 10-digit mobile number"
                value={formData.mobile}
                onChange={handleChange}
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
                name="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                minLength="6"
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

            <label>Confirm Password</label>
            <div className="auth-input-wrap">
              <LockKeyhole size={19} />
              <input
                type={showConfirm ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength="6"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <button type="submit" className="auth-submit">
              Create Account
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Login</Link>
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

export default Signup;
