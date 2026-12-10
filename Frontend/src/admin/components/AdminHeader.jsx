
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const pageTitles = {
  "/admin": "Dashboard",
  "/admin/products": "Products",
  "/admin/categories": "Categories",
  "/admin/orders": "Orders",
  "/admin/customers": "Customers",
  "/admin/inventory": "Inventory",
  "/admin/settings": "Settings",
};

function AdminHeader({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPage =
    pageTitles[location.pathname] || "Administration";

  const adminName =
    localStorage.getItem("adminName") || "Administrator";

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminName");
    localStorage.removeItem("adminUser");

    navigate("/admin/login", { replace: true });
  };

  return (
    <header className="admin-topbar">
      <div className="admin-header-left">
        <button
          className="admin-menu-toggle"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
          type="button"
        >
          ☰
        </button>

        <div className="admin-breadcrumb">
          <span>Workspace</span>
          <span>/</span>
          <strong>{currentPage}</strong>
        </div>
      </div>

      <div className="admin-topbar-right">
        <button
          type="button"
          className="admin-notification"
          aria-label="Notifications"
          title="Notifications"
        >
          ♧
          <span></span>
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">
            {adminName.charAt(0).toUpperCase()}
          </div>

          <div className="admin-profile-info">
            <strong>{adminName}</strong>
            <span>Store Administrator</span>
          </div>
        </div>

        <button
          type="button"
          className="admin-logout-button"
          onClick={handleLogout}
          title="Logout from admin panel"
        >
          ↪ Logout
        </button>
      </div>
    </header>
  );
}

export default AdminHeader;
