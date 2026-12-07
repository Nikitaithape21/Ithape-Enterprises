
import React, { useEffect, useState } from "react";
import "../CSS/Account.css";

function MyProfile() {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    mobileNumber: "",
  });

  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const savedUser = JSON.parse(
      localStorage.getItem("user") || "null"
    );

    if (savedUser) {
      setProfile({
        firstName: savedUser.firstName || "",
        lastName: savedUser.lastName || "",
        mobileNumber: savedUser.mobileNumber || "",
      });
    }
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(profile.mobileNumber)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    const savedUser = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const updatedUser = {
      ...savedUser,
      ...profile,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    setMessage("Profile updated successfully!");
    setEditing(false);
  };

  return (
    <div className="account-page">
      <div className="account-container">
        <div className="account-heading">
          <div>
            <h1>My Profile</h1>
            <p>Manage your personal information.</p>
          </div>

          {!editing && (
            <button
              className="account-primary-btn"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>
          )}
        </div>

        <form className="account-form" onSubmit={handleSubmit}>
          <h2>Personal Information</h2>

          <label>First Name</label>
          <input
            type="text"
            name="firstName"
            value={profile.firstName}
            onChange={handleChange}
            disabled={!editing}
            placeholder="Enter first name"
            required
          />

          <label>Last Name</label>
          <input
            type="text"
            name="lastName"
            value={profile.lastName}
            onChange={handleChange}
            disabled={!editing}
            placeholder="Enter last name"
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobileNumber"
            value={profile.mobileNumber}
            onChange={handleChange}
            disabled={!editing}
            maxLength={10}
            placeholder="Enter 10-digit mobile number"
            required
          />

          {message && (
            <p style={{ color: "#16834a", marginTop: "15px" }}>
              {message}
            </p>
          )}

          {editing && (
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button type="submit" className="account-primary-btn">
                Save Changes
              </button>

              <button
                type="button"
                className="account-primary-btn"
                onClick={() => {
                  setEditing(false);
                  window.location.reload();
                }}
              >
                Cancel
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default MyProfile;
