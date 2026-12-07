import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../CSS/Account.css";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");

    setOrders(Array.isArray(savedOrders) ? savedOrders : []);
  }, []);

  const getOrderItems = (order) => {
    return order.items || order.cartItems || [];
  };

  const getOrderTotal = (order) => {
    if (order.totalAmount !== undefined) {
      return Number(order.totalAmount);
    }

    if (order.total !== undefined) {
      return Number(order.total);
    }

    return getOrderItems(order).reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
      0,
    );
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getOrderStatus = (order) => {
    return order.status || order.orderStatus || "Order Placed";
  };

  const getStatusClass = (status) => {
    const value = status.toLowerCase();

    if (value.includes("deliver")) return "status-delivered";
    if (value.includes("cancel")) return "status-cancelled";
    if (value.includes("ship")) return "status-shipped";
    if (value.includes("process")) return "status-processing";

    return "status-placed";
  };

  const getOrderId = (order) => {
    return order.id || order.orderId || "Order";
  };

  return (
    <div className="orders-page">
      {/* PAGE HEADER */}
      <div className="orders-header">
        <div>
          <span className="orders-label">YOUR ACCOUNT</span>
          <h1>My Orders</h1>
          <p>View and track your recent purchases.</p>
        </div>

        <div className="orders-count">
          <strong>{orders.length}</strong>
          <span>{orders.length === 1 ? "Order" : "Orders"}</span>
        </div>
      </div>

      {/* ORDER LIST */}
      {orders.length > 0 ? (
        <div className="orders-list">
          {orders.map((order, index) => {
            const items = getOrderItems(order);
            const orderTotal = getOrderTotal(order);
            const status = getOrderStatus(order);
            const orderId = getOrderId(order);

            return (
              <div
                className="order-card"
                key={order.id || order.orderId || index}
              >
                {/* ORDER TOP INFORMATION */}
                <div className="order-card-header">
                  <div className="order-info-group">
                    <span className="order-info-label">ORDER ID</span>

                    <strong className="order-id">{orderId}</strong>
                  </div>

                  <div className="order-info-group">
                    <span className="order-info-label">ORDER DATE</span>

                    <strong>
                      {formatDate(
                        order.date || order.orderDate || order.createdAt,
                      )}
                    </strong>
                  </div>

                  <div className="order-status-wrapper">
                    <span className={`order-status ${getStatusClass(status)}`}>
                      {status}
                    </span>
                  </div>
                </div>

                {/* PRODUCT ITEMS */}
                <div className="order-products">
                  {items.length > 0 ? (
                    items.map((item, itemIndex) => (
                      <div
                        className="order-product"
                        key={item.id || item.productId || itemIndex}
                      >
                        <div className="order-product-image">
                          <img
                            src={item.image || "/placeholder.png"}
                            alt={item.name || "Product"}
                          />
                        </div>

                        <div className="order-product-details">
                          <h3>{item.name || "Product"}</h3>

                          {item.category && (
                            <span className="order-product-category">
                              {item.category}
                            </span>
                          )}

                          <p>Quantity: {Number(item.quantity || 1)}</p>
                        </div>

                        <strong className="order-product-price">
                          ₹
                          {(
                            Number(item.price || 0) * Number(item.quantity || 1)
                          ).toLocaleString("en-IN")}
                        </strong>
                      </div>
                    ))
                  ) : (
                    <p className="order-no-products">
                      Product details are unavailable.
                    </p>
                  )}
                </div>

                {/* ORDER FOOTER */}
                <div className="order-card-footer">
                  <div className="order-total">
                    <span>Order Total</span>
                    <strong>₹{orderTotal.toLocaleString("en-IN")}</strong>
                  </div>

                  <div className="order-actions">
                    {/* <Link
                      to={`/order-details/${orderId}`}
                      className="order-details-btn"
                    >
                      View Details
                      <span>→</span>
                    </Link> */}

                    <Link
                      to={`/order-details/${encodeURIComponent(
                        String(order.id ?? order.orderId),
                      )}`}
                      className="order-details-btn"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* EMPTY ORDERS */
        <div className="orders-empty">
          <div className="orders-empty-icon">
            <span>📦</span>
          </div>

          <h2>No Orders Yet</h2>

          <p>
            You haven't placed any orders yet. Explore our products and start
            shopping.
          </p>

          <Link to="/products" className="orders-shop-btn">
            Explore Products →
          </Link>
        </div>
      )}
    </div>
  );
}

export default MyOrders;
