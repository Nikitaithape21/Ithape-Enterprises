
import React from "react";
import "../../admin/CSS/AdminDashboard.css";

const stats = [
  {
    title: "Total Revenue",
    value: "₹2,45,850",
    change: "+12.8%",
    label: "vs last month",
    icon: "₹",
    color: "orange",
  },
  {
    title: "Total Orders",
    value: "1,284",
    change: "+8.2%",
    label: "vs last month",
    icon: "▤",
    color: "blue",
  },
  {
    title: "Total Products",
    value: "356",
    change: "+5.4%",
    label: "vs last month",
    icon: "▣",
    color: "purple",
  },
  {
    title: "Total Customers",
    value: "892",
    change: "+10.6%",
    label: "vs last month",
    icon: "♙",
    color: "green",
  },
];

const orders = [
  {
    id: "#IE1025",
    customer: "Rahul Patil",
    product: "Water Pump 1HP",
    date: "09 Dec 2026",
    amount: "₹4,500",
    status: "Delivered",
  },
  {
    id: "#IE1024",
    customer: "Amit Shinde",
    product: "Asian Paints 20L",
    date: "09 Dec 2026",
    amount: "₹3,200",
    status: "Processing",
  },
  {
    id: "#IE1023",
    customer: "Sneha Jadhav",
    product: "PVC Water Pipe",
    date: "08 Dec 2026",
    amount: "₹2,850",
    status: "Pending",
  },
  {
    id: "#IE1022",
    customer: "Sagar More",
    product: "Agriculture Cutter",
    date: "08 Dec 2026",
    amount: "₹8,900",
    status: "Delivered",
  },
];

const topProducts = [
  {
    name: "Water Pump 1HP",
    category: "Water Pumps",
    sold: 125,
    revenue: "₹1,25,000",
    icon: "💧",
  },
  {
    name: "Asian Paints 20L",
    category: "Paints",
    sold: 98,
    revenue: "₹98,000",
    icon: "🎨",
  },
  {
    name: "PVC Water Pipe",
    category: "Plumbing",
    sold: 84,
    revenue: "₹67,200",
    icon: "🔧",
  },
];

const chartData = [
  { month: "Jan", value: 35 },
  { month: "Feb", value: 55 },
  { month: "Mar", value: 42 },
  { month: "Apr", value: 72 },
  { month: "May", value: 60 },
  { month: "Jun", value: 85 },
  { month: "Jul", value: 68 },
  { month: "Aug", value: 92 },
  { month: "Sep", value: 74 },
  { month: "Oct", value: 100 },
  { month: "Nov", value: 82 },
  { month: "Dec", value: 95 },
];

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      {/* Page heading */}
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's what's happening with your store.</p>
        </div>

        <button
          className="dashboard-date-button"
          type="button"
        >
          ▦ December 2026
        </button>
      </div>

      {/* Statistics */}
      <div className="dashboard-stats">
        {stats.map((stat) => (
          <div className="dashboard-stat-card" key={stat.title}>
            <div className="stat-card-top">
              <span className="stat-title">{stat.title}</span>

              <div className={`stat-icon ${stat.color}`}>
                {stat.icon}
              </div>
            </div>

            <h2>{stat.value}</h2>

            <div className="stat-bottom">
              <span className="stat-change">{stat.change}</span>
              <span>{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Sales chart */}
      <div className="dashboard-middle-grid">
        <div className="dashboard-panel sales-panel">
          <div className="panel-heading">
            <div>
              <h3>Sales Overview</h3>
              <p>Monthly sales performance</p>
            </div>

            <select defaultValue="2026" aria-label="Select year">
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
          </div>

          <div className="sales-summary">
            <h2>₹2,45,850</h2>
            <span>+12.8% compared to previous month</span>
          </div>

          <div className="sales-chart">
            {chartData.map((item) => (
              <div className="chart-column" key={item.month}>
                <div className="chart-bar-wrapper">
                  <div
                    className="chart-bar"
                    style={{ height: `${item.value}%` }}
                    title={`${item.month}: ${item.value}%`}
                  />
                </div>
                <span>{item.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="dashboard-panel quick-actions-panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Actions</h3>
              <p>Manage your store quickly</p>
            </div>
          </div>

          <div className="quick-actions">
            <button type="button" onClick={() => window.location.href = "/admin/products"}>
              <span>＋</span>
              <div>
                <strong>Add Product</strong>
                <small>Create a new product</small>
              </div>
              <b>›</b>
            </button>

            <button type="button" onClick={() => window.location.href = "/admin/categories"}>
              <span>▤</span>
              <div>
                <strong>Add Category</strong>
                <small>Create product category</small>
              </div>
              <b>›</b>
            </button>

            <button type="button" onClick={() => window.location.href = "/admin/orders"}>
              <span>▧</span>
              <div>
                <strong>Manage Orders</strong>
                <small>View customer orders</small>
              </div>
              <b>›</b>
            </button>

            <button type="button" onClick={() => window.location.href = "/admin/inventory"}>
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

      {/* Recent orders */}
      <div className="dashboard-panel recent-orders-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Orders</h3>
            <p>Latest customer orders from your store</p>
          </div>

          <a href="/admin/orders" className="view-all-link">
            View All →
          </a>
        </div>

        <div className="dashboard-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.product}</td>
                  <td>{order.date}</td>
                  <td className="order-amount">{order.amount}</td>
                  <td>
                    <span
                      className={`order-status ${order.status.toLowerCase()}`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top products */}
      <div className="dashboard-panel top-products-panel">
        <div className="panel-heading">
          <div>
            <h3>Top Selling Products</h3>
            <p>Your best performing products</p>
          </div>

          <a href="/admin/products" className="view-all-link">
            View Products →
          </a>
        </div>

        <div className="top-products-list">
          {topProducts.map((product, index) => (
            <div className="top-product-row" key={product.name}>
              <div className="top-product-icon">{product.icon}</div>

              <div className="top-product-info">
                <strong>{product.name}</strong>
                <span>{product.category}</span>
              </div>

              <div className="top-product-sold">
                <strong>{product.sold}</strong>
                <span>Sold</span>
              </div>

              <div className="top-product-revenue">
                <strong>{product.revenue}</strong>
                <span>Revenue</span>
              </div>

              <div className="top-product-rank">
                #{index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
