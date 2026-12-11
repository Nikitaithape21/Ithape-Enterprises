
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminDashboardService } from "../../services/apiService";
import "../../admin/CSS/AdminDashboard.css";

function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const [orders, setOrders] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [summaryData, ordersData, lowStockData] =
        await Promise.all([
          adminDashboardService.getSummary(),
          adminDashboardService.getRecentOrders(),
          adminDashboardService.getLowStockProducts(5),
        ]);

      setSummary(summaryData || {});
      setOrders(Array.isArray(ordersData) ? ordersData : []);
      setLowStockProducts(
        Array.isArray(lowStockData) ? lowStockData : []
      );

    } catch (err) {
      console.error("Dashboard loading error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load dashboard data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const stats = [
    {
      title: "Total Revenue",
      value: formatCurrency(summary?.totalRevenue),
      icon: "₹",
      color: "orange",
    },
    {
      title: "Total Orders",
      value: summary?.totalOrders ?? 0,
      icon: "▤",
      color: "blue",
    },
    {
      title: "Total Products",
      value: summary?.totalProducts ?? 0,
      icon: "▣",
      color: "purple",
    },
    {
      title: "Total Customers",
      value: summary?.totalCustomers ?? 0,
      icon: "♙",
      color: "green",
    },
  ];

  if (loading) {
    return (
      <div className="admin-dashboard">
        <h2>Loading dashboard...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-dashboard">
        <h2>Dashboard Error</h2>
        <p>{error}</p>

        <button type="button" onClick={loadDashboard}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">

      {/* PAGE HEADING */}
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>
            Welcome back! Here's what's happening with your store.
          </p>
        </div>

        <button
          className="dashboard-date-button"
          type="button"
        >
          ▦ {new Date().toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric",
          })}
        </button>
      </div>

      {/* STATISTICS */}
      <div className="dashboard-stats">
        {stats.map((stat) => (
          <div className="dashboard-stat-card" key={stat.title}>
            <div className="stat-card-top">
              <span className="stat-title">
                {stat.title}
              </span>

              <div className={`stat-icon ${stat.color}`}>
                {stat.icon}
              </div>
            </div>

            <h2>{stat.value}</h2>

            {stat.title === "Total Revenue" && (
              <div className="stat-bottom">
                <span>Paid orders revenue</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* DASHBOARD MIDDLE SECTION */}
      <div className="dashboard-middle-grid">

        {/* ORDER SUMMARY */}
        <div className="dashboard-panel sales-panel">
          <div className="panel-heading">
            <div>
              <h3>Order Overview</h3>
              <p>Current order statistics</p>
            </div>
          </div>

          <div className="sales-summary">
            <h2>{summary?.pendingOrders ?? 0}</h2>
            <span>Pending Orders</span>
          </div>

          <div className="sales-summary">
            <h2>{summary?.totalCategories ?? 0}</h2>
            <span>Active Categories</span>
          </div>

          <div className="sales-summary">
            <h2>{summary?.totalOrders ?? 0}</h2>
            <span>Total Orders</span>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="dashboard-panel quick-actions-panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Actions</h3>
              <p>Manage your store quickly</p>
            </div>
          </div>

          <div className="quick-actions">

            <button
              type="button"
              onClick={() => window.location.href = "/admin/products"}
            >
              <span>＋</span>
              <div>
                <strong>Add Product</strong>
                <small>Create a new product</small>
              </div>
              <b>›</b>
            </button>

            <button
              type="button"
              onClick={() => window.location.href = "/admin/categories"}
            >
              <span>▤</span>
              <div>
                <strong>Add Category</strong>
                <small>Create product category</small>
              </div>
              <b>›</b>
            </button>

            <button
              type="button"
              onClick={() => window.location.href = "/admin/orders"}
            >
              <span>▧</span>
              <div>
                <strong>Manage Orders</strong>
                <small>View customer orders</small>
              </div>
              <b>›</b>
            </button>

            <button
              type="button"
              onClick={() => window.location.href = "/admin/inventory"}
            >
              <span>▥</span>
              <div>
                <strong>Check Inventory</strong>
                <small>Monitor product stock</small>
              </div>
              <b>›</b>
            </button>

          </div>
        </div>
      </div>

      {/* RECENT ORDERS */}
      <div className="dashboard-panel recent-orders-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Orders</h3>
            <p>Latest customer orders from your store</p>
          </div>

          <Link to="/admin/orders" className="view-all-link">
            View All →
          </Link>
        </div>

        <div className="dashboard-table-wrapper">
          <table className="dashboard-table">

            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Mobile</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">
                      {order.orderNumber || order.id}
                    </td>

                    <td>{order.customerName || "N/A"}</td>

                    <td>{order.customerMobile || "N/A"}</td>

                    <td>{formatDate(order.orderDate)}</td>

                    <td className="order-amount">
                      {formatCurrency(order.totalAmount)}
                    </td>

                    <td>
                      <span
                        className={`order-status ${String(
                          order.orderStatus || "pending"
                        ).toLowerCase()}`}
                      >
                        {order.orderStatus || "N/A"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

      {/* LOW STOCK PRODUCTS */}
      <div className="dashboard-panel top-products-panel">
        <div className="panel-heading">
          <div>
            <h3>Low Stock Products</h3>
            <p>Products requiring inventory attention</p>
          </div>

          <Link to="/admin/inventory" className="view-all-link">
            View Inventory →
          </Link>
        </div>

        <div className="top-products-list">

          {lowStockProducts.length > 0 ? (
            lowStockProducts.map((product) => (
              <div
                className="top-product-row"
                key={product.id}
              >
                <div className="top-product-icon">
                  📦
                </div>

                <div className="top-product-info">
                  <strong>{product.name}</strong>
                  <span>{product.sku || "No SKU"}</span>
                </div>

                <div className="top-product-sold">
                  <strong>{product.stockQuantity ?? 0}</strong>
                  <span>Available Stock</span>
                </div>

                <div className="top-product-rank">
                  Low Stock
                </div>
              </div>
            ))
          ) : (
            <p>No low-stock products found.</p>
          )}

        </div>
      </div>

    </div>
  );
}

export default AdminDashboard;
