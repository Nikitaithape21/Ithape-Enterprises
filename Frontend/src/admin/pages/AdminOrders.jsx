
import React, { useMemo, useState } from "react";
import "../../admin/CSS/AdminOrders.css";

const initialOrders = [
  {
    id: "ORD-1001",
    customer: "Rahul Patil",
    phone: "9876543210",
    date: "2026-12-08",
    items: [
      { name: "1 HP Water Pump", quantity: 1, price: 4500 },
      { name: "PVC Pipe 1 inch", quantity: 2, price: 800 },
    ],
    total: 6100,
    payment: "UPI",
    paymentStatus: "Paid",
    status: "Delivered",
    address: "Kolhapur, Maharashtra",
  },
  {
    id: "ORD-1002",
    customer: "Sneha Jadhav",
    phone: "9876501234",
    date: "2026-12-08",
    items: [
      { name: "Asian Paints 20L", quantity: 1, price: 3200 },
    ],
    total: 3200,
    payment: "Cash on Delivery",
    paymentStatus: "Pending",
    status: "Processing",
    address: "Pandharwadi, Maharashtra",
  },
  {
    id: "ORD-1003",
    customer: "Amit Shinde",
    phone: "9876512340",
    date: "2026-12-07",
    items: [
      { name: "Agriculture Cutter", quantity: 1, price: 8500 },
    ],
    total: 8500,
    payment: "UPI",
    paymentStatus: "Paid",
    status: "Shipped",
    address: "Sangli, Maharashtra",
  },
  {
    id: "ORD-1004",
    customer: "Priya More",
    phone: "9876523410",
    date: "2026-12-06",
    items: [
      { name: "Electrical Wire Bundle", quantity: 3, price: 650 },
    ],
    total: 1950,
    payment: "Cash on Delivery",
    paymentStatus: "Pending",
    status: "Pending",
    address: "Satara, Maharashtra",
  },
  {
    id: "ORD-1005",
    customer: "Sagar Desai",
    phone: "9876534120",
    date: "2026-12-05",
    items: [
      { name: "Paint Brush Set", quantity: 2, price: 450 },
    ],
    total: 900,
    payment: "UPI",
    paymentStatus: "Paid",
    status: "Cancelled",
    address: "Pune, Maharashtra",
  },
];

const orderStatuses = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function AdminOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState("");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        order.id.toLowerCase().includes(searchValue) ||
        order.customer.toLowerCase().includes(searchValue) ||
        order.phone.includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const totalRevenue = orders
    .filter((order) => order.status === "Delivered")
    .reduce((total, order) => total + order.total, 0);

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );

    setSelectedOrder((previous) =>
      previous?.id === orderId
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  const openOrderDetails = (order) => {
    setSelectedOrder(order);
    setUpdatingStatus(order.status);
  };

  const saveOrderStatus = () => {
    if (!selectedOrder || !updatingStatus) return;

    updateOrderStatus(selectedOrder.id, updatingStatus);
  };

  return (
    <div className="admin-orders">
      <div className="orders-page-heading">
        <div>
          <h1>Order Management</h1>
          <p>Track customer orders and manage order fulfillment.</p>
        </div>
      </div>

      <div className="orders-summary-grid">
        <div className="orders-summary-card">
          <span>Total Orders</span>
          <h2>{orders.length}</h2>
          <small>All customer orders</small>
        </div>

        <div className="orders-summary-card">
          <span>Pending Orders</span>
          <h2>{orders.filter((o) => o.status === "Pending").length}</h2>
          <small>Awaiting confirmation</small>
        </div>

        <div className="orders-summary-card">
          <span>Processing / Shipped</span>
          <h2>
            {orders.filter((o) =>
              ["Processing", "Shipped"].includes(o.status)
            ).length}
          </h2>
          <small>Orders being fulfilled</small>
        </div>

        <div className="orders-summary-card">
          <span>Delivered Revenue</span>
          <h2>{formatCurrency(totalRevenue)}</h2>
          <small>From delivered orders</small>
        </div>
      </div>

      <div className="orders-table-panel">
        <div className="orders-toolbar">
          <div>
            <h3>All Orders</h3>
            <p>Review and manage your customer orders.</p>
          </div>

          <div className="orders-filters">
            <input
              type="search"
              placeholder="Search order or customer..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter orders by status"
            >
              <option value="All">All Status</option>
              {orderStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="orders-table-wrapper">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Payment</th>
                <th>Total Amount</th>
                <th>Order Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong className="order-id">{order.id}</strong>
                    </td>

                    <td>
                      <div className="order-customer">
                        <strong>{order.customer}</strong>
                        <span>{order.phone}</span>
                      </div>
                    </td>

                    <td>{order.date}</td>

                    <td>
                      <div className="order-payment">
                        <strong>{order.payment}</strong>
                        <span
                          className={`payment-status ${order.paymentStatus.toLowerCase()}`}
                        >
                          {order.paymentStatus}
                        </span>
                      </div>
                    </td>

                    <td className="order-amount">
                      {formatCurrency(order.total)}
                    </td>

                    <td>
                      <span
                        className={`order-status ${order.status.toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="view-order-btn"
                        onClick={() => openOrderDetails(order)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-orders">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="orders-table-footer">
          Showing {filteredOrders.length} of {orders.length} orders
        </div>
      </div>

      {selectedOrder && (
        <div
          className="order-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="order-details-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="order-modal-heading">
              <div>
                <h2>Order Details</h2>
                <p>{selectedOrder.id}</p>
              </div>

              <button
                type="button"
                className="close-order-modal"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="order-detail-section">
              <h3>Customer Information</h3>

              <div className="order-detail-grid">
                <div>
                  <span>Customer Name</span>
                  <strong>{selectedOrder.customer}</strong>
                </div>

                <div>
                  <span>Phone Number</span>
                  <strong>{selectedOrder.phone}</strong>
                </div>

                <div>
                  <span>Order Date</span>
                  <strong>{selectedOrder.date}</strong>
                </div>

                <div>
                  <span>Delivery Address</span>
                  <strong>{selectedOrder.address}</strong>
                </div>
              </div>
            </div>

            <div className="order-detail-section">
              <h3>Ordered Products</h3>

              <div className="order-items-list">
                {selectedOrder.items.map((item, index) => (
                  <div className="order-item-row" key={index}>
                    <div>
                      <strong>{item.name}</strong>
                      <span>Quantity: {item.quantity}</span>
                    </div>

                    <strong>
                      {formatCurrency(item.price * item.quantity)}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="order-total-row">
                <span>Total Amount</span>
                <strong>{formatCurrency(selectedOrder.total)}</strong>
              </div>
            </div>

            <div className="order-detail-section">
              <h3>Payment Information</h3>

              <div className="order-detail-grid">
                <div>
                  <span>Payment Method</span>
                  <strong>{selectedOrder.payment}</strong>
                </div>

                <div>
                  <span>Payment Status</span>
                  <strong>{selectedOrder.paymentStatus}</strong>
                </div>
              </div>
            </div>

            <div className="order-status-update">
              <label htmlFor="orderStatus">Update Order Status</label>

              <select
                id="orderStatus"
                value={updatingStatus}
                onChange={(event) => setUpdatingStatus(event.target.value)}
              >
                {orderStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={saveOrderStatus}
                disabled={updatingStatus === selectedOrder.status}
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
