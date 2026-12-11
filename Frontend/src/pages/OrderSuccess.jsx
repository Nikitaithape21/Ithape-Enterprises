
import React from "react";
import { Link } from "react-router-dom";
import "../CSS/Checkout.css";

function OrderSuccess() {
  let order = null;

  try {
    order = JSON.parse(localStorage.getItem("lastOrder") || "null");
  } catch (error) {
    console.error("Invalid saved order:", error);
  }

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

  const items = Array.isArray(order.items) ? order.items : [];

  const totalAmount = Number(order.totalAmount) || 0;

  const paymentMethod =
    order.paymentMethod === "COD"
      ? "Cash on Delivery"
      : order.paymentMethod || "Not available";

  const orderStatus = order.orderStatus || "PENDING";

  return (
    <div className="order-success-page">
      <div className="order-success-card">

        <div className="success-icon">✓</div>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Thank you for shopping with Ithape Enterprises.
          Your order has been recorded successfully.
        </p>

        {/* ORDER INFORMATION */}
        <div className="success-order-info">

          <div>
            <span>Order Number</span>
            <strong>{order.orderNumber || order.id || "N/A"}</strong>
          </div>

          <div>
            <span>Order Status</span>
            <strong className="success-status">
              {orderStatus}
            </strong>
          </div>

          <div>
            <span>Payment Method</span>
            <strong>{paymentMethod}</strong>
          </div>

          <div>
            <span>Total Amount</span>
            <strong>
              ₹{totalAmount.toLocaleString("en-IN")}
            </strong>
          </div>

          {order.deliveryAddress && (
            <div>
              <span>Delivery Address</span>
              <strong>{order.deliveryAddress}</strong>
            </div>
          )}

        </div>

        {/* ORDERED PRODUCTS */}
        <div className="success-products">
          <h3>Ordered Products</h3>

          {items.length > 0 ? (
            items.map((item) => (
              <div className="success-product" key={item.id}>

                <span>
                  {item.productName || "Product"} × {item.quantity}
                </span>

                <strong>
                  ₹{Number(item.subtotal || 0).toLocaleString("en-IN")}
                </strong>

              </div>
            ))
          ) : (
            <p>No product details available.</p>
          )}

        </div>

        {/* ACTIONS */}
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
