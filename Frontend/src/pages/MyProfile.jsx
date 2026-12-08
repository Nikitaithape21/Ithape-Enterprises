
import React, { useEffect, useState } from "react";
import "../CSS/Account.css";

const API_URL = "http://localhost:8080/api/auth";

function MyProfile() {
  const [profile, setProfile] = useState({
    fullName: "",
    mobileNumber: "",
    address: "",
  });

  const [originalProfile, setOriginalProfile] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch logged-in user's profile
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login to view your profile.");
      setMessageType("error");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/me`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.status === 401 || response.status === 403) {
        setMessage("Your session has expired. Please login again.");
        setMessageType("error");
        setLoading(false);
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to fetch profile.");
      }

      const data = await response.json();

      const userProfile = {
        fullName: data.fullName || "",
        mobileNumber: data.mobileNumber || "",
        address: data.address || "",
      };

      setProfile(userProfile);
      setOriginalProfile(userProfile);

      // Keep local user information synchronized
      const savedUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...savedUser,
          ...data,
        })
      );
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  // Save updated profile to PostgreSQL
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!profile.fullName.trim()) {
      setMessage("Please enter your full name.");
      setMessageType("error");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login again.");
      setMessageType("error");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/profile`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: profile.fullName.trim(),
          address: profile.address.trim(),
        }),
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        throw new Error("Your session has expired. Please login again.");
      }

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed.");
      }

      const updatedProfile = {
        fullName: data.fullName || "",
        mobileNumber: data.mobileNumber || "",
        address: data.address || "",
      };

      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);

      const savedUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...savedUser,
          ...data,
        })
      );

      setMessage("Profile updated successfully!");
      setMessageType("success");
      setEditing(false);
    } catch (error) {
      setMessage(error.message || "Unable to update profile.");
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  // Cancel editing and restore original values
  const handleCancel = () => {
    if (originalProfile) {
      setProfile(originalProfile);
    }

    setEditing(false);
    setMessage("");
  };

  if (loading) {
    return (
      <div className="account-page">
        <div className="account-container">
          <h2>Loading your profile...</h2>
        </div>
      </div>
    );
  }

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
              type="button"
              className="account-primary-btn"
              onClick={() => {
                setEditing(true);
                setMessage("");
              }}
              disabled={!originalProfile}
            >
              Edit Profile
            </button>
          )}
        </div>

        <form className="account-form" onSubmit={handleSubmit}>
          <h2>Personal Information</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={profile.fullName}
            onChange={handleChange}
            disabled={!editing}
            placeholder="Enter your full name"
            maxLength={100}
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobileNumber"
            value={profile.mobileNumber}
            disabled
            placeholder="Mobile number"
          />

          <label>Address</label>
          <textarea
            name="address"
            value={profile.address}
            onChange={handleChange}
            disabled={!editing}
            placeholder="Enter your address"
            maxLength={500}
            rows={4}
          />

          {message && (
            <p
              style={{
                color:
                  messageType === "success" ? "#16834a" : "#d32f2f",
                marginTop: "15px",
              }}
            >
              {message}
            </p>
          )}

          {editing && (
            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "20px",
                flexWrap: "wrap",
              }}
            >
              <button
                type="submit"
                className="account-primary-btn"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                className="account-primary-btn"
                onClick={handleCancel}
                disabled={saving}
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
