
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import "../CSS/AdminLayout.css";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="admin-layout">
      <AdminSidebar onNavigate={closeSidebar} />

      {sidebarOpen && (
        <div
          className="admin-overlay"
          onClick={closeSidebar}
        />
      )}

      <main className="admin-main">
        <AdminHeader
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />

        <section className="admin-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default AdminLayout;
