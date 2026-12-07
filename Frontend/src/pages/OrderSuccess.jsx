
import React from "react";
import { Link } from "react-router-dom";
import "../CSS/Checkout.css";

function OrderSuccess() {
  const order = JSON.parse(localStorage.getItem("lastOrder") || "null");

  if (!order) {
    return (
      <div className="order-success-page">
        <div className="order-success-card">
          <h2>No recent order found</h2>
          <p>Please browse products and place an order.</p>
          <Link to="/products">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="order-success-page">
      <div className="order-success-card">
        <div className="success-icon">✓</div>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Thank you for shopping with Ithape Enterprises.
          Your order has been recorded.
        </p>

        <div className="success-order-info">
          <div>
            <span>Order ID</span>
            <strong>{order.id}</strong>
          </div>

          <div>
            <span>Order Status</span>
            <strong className="success-status">{order.status}</strong>
          </div>

          <div>
            <span>Payment Method</span>
            <strong>{order.customer.paymentMethod}</strong>
          </div>

          <div>
            <span>Total Amount</span>
            <strong>
              ₹{Number(order.totalAmount).toLocaleString("en-IN")}
            </strong>
          </div>
        </div>

        <div className="success-products">
          <h3>Ordered Products</h3>

          {order.items.map((item) => (
            <div className="success-product" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <strong>
                ₹
                {(
                  Number(item.price) * Number(item.quantity)
                ).toLocaleString("en-IN")}
              </strong>
            </div>
          ))}
        </div>

        <div className="success-actions">
          <Link to="/my-orders" className="success-orders-btn">
            View My Orders
          </Link>

          <Link to="/products" className="success-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
