
import React, { useState } from "react";
import "../../admin/CSS/AdminSettings.css";

const initialSettings = {
  storeName: "Ithape Enterprises",
  email: "info@ithapeenterprises.com",
  phone: "",
  address: "Pandharwadi Phata",
  city: "",
  state: "Maharashtra",
  pincode: "",
  adminName: localStorage.getItem("adminName") || "Administrator",
  adminEmail: "",
  orderNotifications: true,
  lowStockNotifications: true,
  customerNotifications: false,
  codEnabled: true,
  upiEnabled: true,
  storeOpen: true,
};

function AdminSettings() {
  const [settings, setSettings] = useState(initialSettings);
  const [activeTab, setActiveTab] = useState("store");
  const [savedMessage, setSavedMessage] = useState("");

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setSavedMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Frontend-only save. API persistence will be added later.
    localStorage.setItem("adminName", settings.adminName);
    localStorage.setItem(
      "ithapeAdminSettings",
      JSON.stringify(settings)
    );

    setSavedMessage("Settings saved successfully.");
  };

  const resetSettings = () => {
    const confirmed = window.confirm(
      "Reset all settings to their initial values?"
    );

    if (!confirmed) return;

    setSettings(initialSettings);
    setSavedMessage("");
  };

  return (
    <div className="admin-settings">
      <div className="settings-page-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your store, administrator profile and preferences.</p>
        </div>
      </div>

      <div className="settings-layout">
        <aside className="settings-navigation">
          <button
            type="button"
            className={activeTab === "store" ? "active" : ""}
            onClick={() => setActiveTab("store")}
          >
            <span>▣</span>
            Store Information
          </button>

          <button
            type="button"
            className={activeTab === "profile" ? "active" : ""}
            onClick={() => setActiveTab("profile")}
          >
            <span>♙</span>
            Admin Profile
          </button>

          <button
            type="button"
            className={activeTab === "notifications" ? "active" : ""}
            onClick={() => setActiveTab("notifications")}
          >
            <span>♧</span>
            Notifications
          </button>

          <button
            type="button"
            className={activeTab === "payments" ? "active" : ""}
            onClick={() => setActiveTab("payments")}
          >
            <span>₹</span>
            Payment Settings
          </button>
        </aside>

        <form className="settings-form" onSubmit={handleSubmit}>
          {activeTab === "store" && (
            <div className="settings-section">
              <div className="settings-section-heading">
                <h2>Store Information</h2>
                <p>Update your business details and store address.</p>
              </div>

              <div className="settings-form-grid">
                <div className="settings-field full-width">
                  <label htmlFor="storeName">Store Name</label>
                  <input
                    id="storeName"
                    name="storeName"
                    value={settings.storeName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="settings-field">
                  <label htmlFor="email">Business Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={settings.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="settings-field">
                  <label htmlFor="phone">Business Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={settings.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                  />
                </div>

                <div className="settings-field full-width">
                  <label htmlFor="address">Street / Area Address</label>
                  <input
                    id="address"
                    name="address"
                    value={settings.address}
                    onChange={handleChange}
                  />
                </div>

                <div className="settings-field">
                  <label htmlFor="city">City / District</label>
                  <input
                    id="city"
                    name="city"
                    value={settings.city}
                    onChange={handleChange}
                    placeholder="Enter city or district"
                  />
                </div>

                <div className="settings-field">
                  <label htmlFor="state">State</label>
                  <input
                    id="state"
                    name="state"
                    value={settings.state}
                    onChange={handleChange}
                  />
                </div>

                <div className="settings-field">
                  <label htmlFor="pincode">PIN Code</label>
                  <input
                    id="pincode"
                    name="pincode"
                    value={settings.pincode}
                    onChange={handleChange}
                    placeholder="Enter PIN code"
                  />
                </div>
              </div>

              <div className="settings-toggle-card store-status-card">
                <div>
                  <strong>Store Availability</strong>
                  <p>Control whether your store is accepting orders.</p>
                </div>

                <label className="settings-switch">
                  <input
                    type="checkbox"
                    name="storeOpen"
                    checked={settings.storeOpen}
                    onChange={handleChange}
                  />
                  <span className="settings-switch-slider"></span>
                </label>
              </div>

              <div className="store-status-label">
                Store is currently{" "}
                <strong>{settings.storeOpen ? "Open" : "Closed"}</strong>
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="settings-section">
              <div className="settings-section-heading">
                <h2>Administrator Profile</h2>
                <p>Manage the profile information displayed in your panel.</p>
              </div>

              <div className="settings-profile-preview">
                <div className="settings-profile-avatar">
                  {settings.adminName.charAt(0).toUpperCase() || "A"}
                </div>
                <div>
                  <strong>{settings.adminName || "Administrator"}</strong>
                  <span>Store Administrator</span>
                </div>
              </div>

              <div className="settings-form-grid">
                <div className="settings-field full-width">
                  <label htmlFor="adminName">Administrator Name</label>
                  <input
                    id="adminName"
                    name="adminName"
                    value={settings.adminName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="settings-field full-width">
                  <label htmlFor="adminEmail">Administrator Email</label>
                  <input
                    id="adminEmail"
                    type="email"
                    name="adminEmail"
                    value={settings.adminEmail}
                    onChange={handleChange}
                    placeholder="Enter administrator email"
                  />
                </div>
              </div>

              <div className="settings-info-note">
                Password changes and account security will be connected to
                the backend authentication system later.
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="settings-section">
              <div className="settings-section-heading">
                <h2>Notification Preferences</h2>
                <p>Choose which store events you want to monitor.</p>
              </div>

              <div className="settings-options-list">
                <div className="settings-toggle-card">
                  <div>
                    <strong>New Order Notifications</strong>
                    <p>Receive alerts when a customer places an order.</p>
                  </div>
                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      name="orderNotifications"
                      checked={settings.orderNotifications}
                      onChange={handleChange}
                    />
                    <span className="settings-switch-slider"></span>
                  </label>
                </div>

                <div className="settings-toggle-card">
                  <div>
                    <strong>Low Stock Alerts</strong>
                    <p>Get notified when product stock reaches its minimum.</p>
                  </div>
                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      name="lowStockNotifications"
                      checked={settings.lowStockNotifications}
                      onChange={handleChange}
                    />
                    <span className="settings-switch-slider"></span>
                  </label>
                </div>

                <div className="settings-toggle-card">
                  <div>
                    <strong>Customer Notifications</strong>
                    <p>Enable customer-related activity notifications.</p>
                  </div>
                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      name="customerNotifications"
                      checked={settings.customerNotifications}
                      onChange={handleChange}
                    />
                    <span className="settings-switch-slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === "payments" && (
            <div className="settings-section">
              <div className="settings-section-heading">
                <h2>Payment Settings</h2>
                <p>Choose the payment methods available to customers.</p>
              </div>

              <div className="settings-options-list">
                <div className="settings-toggle-card">
                  <div>
                    <strong>Cash on Delivery</strong>
                    <p>Allow customers to pay when their order is delivered.</p>
                  </div>
                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      name="codEnabled"
                      checked={settings.codEnabled}
                      onChange={handleChange}
                    />
                    <span className="settings-switch-slider"></span>
                  </label>
                </div>

                <div className="settings-toggle-card">
                  <div>
                    <strong>UPI Payments</strong>
                    <p>Allow customers to pay using UPI.</p>
                  </div>
                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      name="upiEnabled"
                      checked={settings.upiEnabled}
                      onChange={handleChange}
                    />
                    <span className="settings-switch-slider"></span>
                  </label>
                </div>
              </div>

              <div className="settings-info-note">
                Payment gateway integration and transaction verification
                will be implemented in the backend phase.
              </div>
            </div>
          )}

          <div className="settings-form-footer">
            <div className="settings-save-message" role="status">
              {savedMessage}
            </div>

            <div className="settings-footer-actions">
              <button
                type="button"
                className="settings-reset-btn"
                onClick={resetSettings}
              >
                Reset
              </button>

              <button type="submit" className="settings-save-btn">
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminSettings;
