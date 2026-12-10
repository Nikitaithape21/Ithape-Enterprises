
import React from "react";
import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/admin", icon: "▦", end: true },
  { name: "Products", path: "/admin/products", icon: "▣" },
  { name: "Categories", path: "/admin/categories", icon: "▤" },
  { name: "Orders", path: "/admin/orders", icon: "▧" },
  { name: "Customers", path: "/admin/customers", icon: "♙" },
  { name: "Inventory", path: "/admin/inventory", icon: "▥" },
];

function AdminSidebar({ sidebarOpen, onNavigate }) {
  return (
    <aside
      className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}
    >
      <div className="admin-brand">
        <div className="admin-brand-logo">IE</div>

        <div>
          <h2>Ithape Enterprises</h2>
          <span>ADMIN PANEL</span>
        </div>
      </div>

      <div className="admin-menu-label">MAIN MENU</div>

      <nav className="admin-navigation">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            <span className="admin-nav-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="admin-menu-label">PREFERENCES</div>

      <nav className="admin-navigation">
        <NavLink
          to="/admin/settings"
          onClick={onNavigate}
          className={({ isActive }) =>
            `admin-nav-link ${isActive ? "active" : ""}`
          }
        >
          <span className="admin-nav-icon">⚙</span>
          <span>Settings</span>
        </NavLink>
      </nav>

      <div className="admin-sidebar-bottom">
        <div className="admin-support-card">
          <span className="support-icon">✦</span>
          <h4>Store Management</h4>
          <p>
            Manage your products, orders and customers in one place.
          </p>
        </div>

        <div className="admin-sidebar-footer">
          <span className="admin-status-dot"></span>
          System Active
        </div>
      </div>
    </aside>
  );
}

export default AdminSidebar;
