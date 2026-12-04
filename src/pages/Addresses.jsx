
import React, { useState } from "react";
import "../CSS/Account.css";

function Addresses() {
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      alert("Enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      alert("Enter a valid 6-digit PIN code.");
      return;
    }

    setAddresses([...addresses, { ...formData, id: Date.now() }]);

    setFormData({
      fullName: "",
      mobile: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });

    setShowForm(false);
  };

  const deleteAddress = (id) => {
    setAddresses(addresses.filter((item) => item.id !== id));
  };

  return (
    <div className="account-page">
      <div className="account-container">
        <div className="account-heading">
          <div>
            <h1>My Addresses</h1>
            <p>Manage your delivery addresses.</p>
          </div>

          <button
            className="account-primary-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Cancel" : "+ Add Address"}
          </button>
        </div>

        {showForm && (
          <form className="account-form" onSubmit={handleSubmit}>
            <h2>Add New Address</h2>

            <label>Full Name</label>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter full name"
            />

            <label>Mobile Number</label>
            <input
              name="mobile"
              type="tel"
              maxLength={10}
              value={formData.mobile}
              onChange={handleChange}
              required
              placeholder="10-digit mobile number"
            />

            <label>Full Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              placeholder="House number, street, area"
            />

            <label>City</label>
            <input
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />

            <label>State</label>
            <input
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            />

            <label>PIN Code</label>
            <input
              name="pincode"
              type="text"
              maxLength={6}
              value={formData.pincode}
              onChange={handleChange}
              required
            />

            <button type="submit" className="account-primary-btn">
              Save Address
            </button>
          </form>
        )}

        {addresses.length > 0 ? (
          <div className="addresses-grid">
            {addresses.map((item) => (
              <div className="address-card" key={item.id}>
                <h3>{item.fullName}</h3>
                <p>{item.mobile}</p>
                <p>{item.address}</p>
                <p>
                  {item.city}, {item.state} - {item.pincode}
                </p>

                <button
                  className="address-delete-btn"
                  onClick={() => deleteAddress(item.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        ) : (
          !showForm && (
            <div className="account-empty">
              <h2>No addresses saved</h2>
              <p>Add an address to manage your delivery details.</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default Addresses;
