
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

function AdminProtectedRoute() {
  const location = useLocation();

  const adminToken = localStorage.getItem("adminToken");

  // Allow preview access only during local development.
  const previewMode =
    import.meta.env.DEV &&
    localStorage.getItem("adminPreview") === "true";

  if (previewMode) {
    return <Outlet />;
  }

  if (!adminToken) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}

export default AdminProtectedRoute;
