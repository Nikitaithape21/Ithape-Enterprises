
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "../CSS/Account.css";

function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  
useEffect(() => {
  const savedOrders = JSON.parse(
    localStorage.getItem("orders") || "[]"
  );

  const urlOrderId = decodeURIComponent(id || "").trim();

  console.log("ID from URL:", urlOrderId);
  console.log("Saved orders:", savedOrders);

  const selectedOrder = savedOrders.find((item) => {
    const savedId = String(
      item.id ?? item.orderId ?? ""
    ).trim();

    return savedId === urlOrderId;
  });

  console.log("Matched order:", selectedOrder);

  setOrder(selectedOrder || null);
}, [id]);


  if (!order) {
    return (
      <div className="order-details-page">
        <div className="order-not-found">
          <div className="order-not-found-icon">📦</div>
          <h2>Order Not Found</h2>
          <p>We couldn't find the order you're looking for.</p>
          <Link to="/my-orders" className="order-back-btn">
            Back to My Orders
          </Link>
        </div>
      </div>
    );
  }

  const items = order.items || order.cartItems || [];

  const orderId = order.id || order.orderId;

  const orderDate =
    order.date || order.orderDate || order.createdAt;

  const status =
    order.status || order.orderStatus || "Order Placed";

  const paymentMethod =
    order.paymentMethod || order.payment || "Not specified";

  const address =
    order.deliveryAddress ||
    order.shippingAddress ||
    order.address ||
    {};

  const customerName =
    address.name || order.customerName || order.name || "Not provided";

  const mobile =
    address.mobile ||
    address.phone ||
    order.mobile ||
    order.phone ||
    "Not provided";

  const deliveryAddress =
    address.address ||
    address.street ||
    order.fullAddress ||
    "Not provided";

  const location =
    address.location ||
    address.city ||
    order.location ||
    "";

  const state =
    address.state || order.state || "";

  const pincode =
    address.pincode ||
    address.postalCode ||
    order.pincode ||
    "";

  const totalAmount =
    Number(
      order.totalAmount ??
      order.total ??
      items.reduce(
        (sum, item) =>
          sum +
          Number(item.price || 0) *
            Number(item.quantity || 1),
        0
      )
    );

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const statusClass = status.toLowerCase().includes("deliver")
    ? "status-delivered"
    : status.toLowerCase().includes("cancel")
    ? "status-cancelled"
    : status.toLowerCase().includes("ship")
    ? "status-shipped"
    : status.toLowerCase().includes("process")
    ? "status-processing"
    : "status-placed";

  return (
    <div className="order-details-page">

      {/* PAGE HEADER */}
      <div className="order-details-heading">

        <div>
          <Link to="/my-orders" className="order-back-link">
            ← Back to My Orders
          </Link>

          <h1>Order Details</h1>

          <p>
            View your order information and purchased products.
          </p>
        </div>

        <span className={`order-status ${statusClass}`}>
          {status}
        </span>

      </div>

      {/* ORDER ID CARD */}
      <div className="order-id-banner">
        <div>
          <span>ORDER NUMBER</span>
          <h2>{orderId}</h2>
        </div>

        <div className="order-date-banner">
          <span>ORDER DATE</span>
          <strong>{formatDate(orderDate)}</strong>
        </div>
      </div>

      {/* ORDER INFORMATION GRID */}
      <div className="order-details-grid">

        {/* ORDER INFORMATION */}
        <div className="order-detail-card">

          <div className="order-detail-card-title">
            <span className="order-detail-icon">📋</span>
            <h2>Order Information</h2>
          </div>

          <div className="order-detail-row">
            <span>Order ID</span>
            <strong>{orderId}</strong>
          </div>

          <div className="order-detail-row">
            <span>Order Date</span>
            <strong>{formatDate(orderDate)}</strong>
          </div>

          <div className="order-detail-row">
            <span>Order Status</span>
            <strong className="order-status-text">
              {status}
            </strong>
          </div>

          <div className="order-detail-row">
            <span>Payment Method</span>
            <strong>{paymentMethod}</strong>
          </div>

        </div>

        {/* DELIVERY INFORMATION */}
        <div className="order-detail-card">

          <div className="order-detail-card-title">
            <span className="order-detail-icon">📍</span>
            <h2>Delivery Information</h2>
          </div>

          <div className="delivery-information">

            <strong>{customerName}</strong>

            <p>
              <span>Mobile:</span> {mobile}
            </p>

            <p>
              <span>Address:</span> {deliveryAddress}
            </p>

            {(location || state || pincode) && (
              <p>
                <span>Location:</span>{" "}
                {[location, state, pincode]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            )}

          </div>

        </div>

      </div>

      {/* ORDERED PRODUCTS */}
      <div className="order-detail-card ordered-products-card">

        <div className="order-detail-card-title">
          <span className="order-detail-icon">🛍️</span>

          <div>
            <h2>Ordered Products</h2>
            <p>{items.length} product(s) in this order</p>
          </div>
        </div>

        {items.length > 0 ? (
          <div className="ordered-products-list">

            {items.map((item, index) => {
              const quantity = Number(item.quantity || 1);
              const price = Number(item.price || 0);

              return (
                <div
                  className="ordered-product-item"
                  key={item.id || item.productId || index}
                >

                  <div className="ordered-product-image">
                    <img
                      src={item.image || "/placeholder.png"}
                      alt={item.name || "Product"}
                    />
                  </div>

                  <div className="ordered-product-info">
                    <h3>{item.name || "Product"}</h3>

                    {item.category && (
                      <span>{item.category}</span>
                    )}

                    <p>Quantity: {quantity}</p>

                    <small>
                      ₹{price.toLocaleString("en-IN")} per item
                    </small>
                  </div>

                  <strong className="ordered-product-total">
                    ₹{(price * quantity).toLocaleString("en-IN")}
                  </strong>

                </div>
              );
            })}

          </div>
        ) : (
          <p className="order-detail-empty">
            Product details are unavailable.
          </p>
        )}

      </div>

      {/* PAYMENT AND TOTAL */}
      <div className="order-payment-card">

        <div>
          <span>Payment Method</span>
          <strong>{paymentMethod}</strong>
        </div>

        <div className="order-grand-total">
          <span>Total Order Amount</span>
          <strong>
            ₹{totalAmount.toLocaleString("en-IN")}
          </strong>
        </div>

      </div>

      {/* BOTTOM ACTION */}
      <div className="order-bottom-actions">
        <Link to="/my-orders" className="order-back-btn">
          ← Back to My Orders
        </Link>

        <Link to="/products" className="order-shop-btn">
          Continue Shopping →
        </Link>
      </div>

    </div>
  );
}

export default OrderDetails;
