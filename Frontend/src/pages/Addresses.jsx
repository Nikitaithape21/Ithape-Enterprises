
import React, { useEffect, useState } from "react";
import "../CSS/Account.css";

function Addresses() {
  const [addresses, setAddresses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ithape_addresses") || "[]");
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    localStorage.setItem("ithape_addresses", JSON.stringify(addresses));
  }, [addresses]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      setMessage("Please enter a valid 6-digit PIN code.");
      return;
    }

    const newAddress = {
      ...formData,
      id: Date.now(),
    };

    setAddresses((previous) => [...previous, newAddress]);

    setFormData({
      fullName: "",
      mobile: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });

    setMessage("");
    setShowForm(false);
  };

  const deleteAddress = (id) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      setAddresses((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  return (
    <div className="account-page">
      <div className="account-container">

        {/* PAGE HEADER */}
        <div className="account-heading addresses-heading">
          <div>
            <span className="addresses-eyebrow">YOUR ACCOUNT</span>
            <h1>My Addresses</h1>
            <p>Manage your delivery addresses in one place.</p>
          </div>

          <button
            type="button"
            className="account-primary-btn addresses-add-btn"
            onClick={() => {
              setShowForm(!showForm);
              setMessage("");
            }}
          >
            {showForm ? "Cancel" : "+ Add New Address"}
          </button>
        </div>

        {/* ADD ADDRESS FORM */}
        {showForm && (
          <form
            className="account-form addresses-form"
            onSubmit={handleSubmit}
          >
            <div className="addresses-form-heading">
              <div>
                <h2>Add New Address</h2>
                <p>Enter your delivery details below.</p>
              </div>
              <span className="addresses-form-icon">📍</span>
            </div>

            <div className="addresses-fields-grid">

              <div className="addresses-field">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Enter full name"
                />
              </div>

              <div className="addresses-field">
                <label htmlFor="mobile">Mobile Number</label>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  maxLength={10}
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                  placeholder="10-digit mobile number"
                />
              </div>

              <div className="addresses-field addresses-field-full">
                <label htmlFor="address">Full Address</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  placeholder="House number, street, area"
                  rows={3}
                />
              </div>

              <div className="addresses-field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  placeholder="Enter city"
                />
              </div>

              <div className="addresses-field">
                <label htmlFor="state">State</label>
                <input
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  placeholder="Enter state"
                />
              </div>

              <div className="addresses-field">
                <label htmlFor="pincode">PIN Code</label>
                <input
                  id="pincode"
                  name="pincode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                  placeholder="6-digit PIN code"
                />
              </div>

            </div>

            {message && (
              <p className="addresses-error">{message}</p>
            )}

            <div className="addresses-form-actions">
              <button
                type="button"
                className="addresses-cancel-btn"
                onClick={() => {
                  setShowForm(false);
                  setMessage("");
                }}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="account-primary-btn"
              >
                Save Address →
              </button>
            </div>
          </form>
        )}

        {/* SAVED ADDRESSES */}
        <div className="addresses-section">
          <div className="addresses-section-heading">
            <div>
              <h2>Saved Addresses</h2>
              <p>Your available delivery locations.</p>
            </div>

            <span className="addresses-count">
              {addresses.length} Saved
            </span>
          </div>

          {addresses.length > 0 ? (
            <div className="addresses-grid">
              {addresses.map((item) => (
                <div className="address-card" key={item.id}>
                  <div className="address-card-top">
                    <span className="address-location-icon">📍</span>

                    <button
                      type="button"
                      className="address-delete-btn"
                      onClick={() => deleteAddress(item.id)}
                    >
                      Delete
                    </button>
                  </div>

                  <h3>{item.fullName}</h3>

                  <p className="address-mobile">
                    ☎ {item.mobile}
                  </p>

                  <p className="address-description">
                    {item.address}
                  </p>

                  <p className="address-city">
                    {item.city}, {item.state} - {item.pincode}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            !showForm && (
              <div className="account-empty addresses-empty">
                <div className="addresses-empty-icon">📍</div>
                <h2>No addresses saved yet</h2>
                <p>
                  Add your delivery address to make your future
                  shopping experience easier.
                </p>

                <button
                  type="button"
                  className="account-primary-btn"
                  onClick={() => setShowForm(true)}
                >
                  + Add Your First Address
                </button>
              </div>
            )
          )}
        </div>

      </div>
    </div>
  );
}

export default Addresses;
