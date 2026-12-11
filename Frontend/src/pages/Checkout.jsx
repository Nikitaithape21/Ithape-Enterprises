
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../CSS/Checkout.css";

import { cartService, orderService } from "../services/apiService";

function Checkout() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "COD",
  });

  // LOAD CART FROM DATABASE
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    const loadCart = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await cartService.getCart();

        setCartItems(
          Array.isArray(response?.items) ? response.items : []
        );

        setTotalAmount(Number(response?.totalAmount) || 0);
      } catch (err) {
        console.error("Checkout cart loading error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load your cart. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, [navigate]);

  // FORM INPUT HANDLER
  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  // PLACE ORDER
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (!formData.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    // Backend expects productId and quantity for each item.
    const orderItems = cartItems.map((item) => ({
      productId: Number(item.productId),
      quantity: Number(item.quantity),
    }));

    if (
      orderItems.some(
        (item) =>
          !Number.isInteger(item.productId) ||
          item.productId <= 0 ||
          !Number.isInteger(item.quantity) ||
          item.quantity < 1
      )
    ) {
      setError("Invalid product information in your cart.");
      return;
    }

    const deliveryAddress = [
      formData.fullName.trim(),
      formData.address.trim(),
      formData.city.trim(),
      formData.state.trim(),
      `PIN: ${formData.pincode}`,
      `Mobile: ${formData.mobile}`,
    ].join(", ");

    const orderRequest = {
      items: orderItems,
      deliveryAddress,
      paymentMethod: "COD",
      notes: `Customer name: ${formData.fullName.trim()}; Contact number: ${formData.mobile}`,
    };

    try {
      setSubmitting(true);
      setError("");

      // SAVE ORDER IN DATABASE
      const orderResponse = await orderService.placeOrder(
        orderRequest
      );

      // Keep the backend response for the order-success page.
      localStorage.setItem(
        "lastOrder",
        JSON.stringify(orderResponse)
      );

      // Clear the database cart after successful order placement.
      try {
        await cartService.clearCart();
      } catch (clearError) {
        console.error(
          "Order placed, but cart could not be cleared:",
          clearError
        );
      }

      // Navigate only after order creation succeeds.
      navigate("/order-success", {
        state: { order: orderResponse },
      });

    } catch (err) {
      console.error("Order placement failed:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data?.detail ||
        err.response?.data?.error ||
        "Unable to place your order. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <h2>Loading checkout...</h2>
        </div>
      </div>
    );
  }

  // EMPTY CART
  if (cartItems.length === 0 && !error) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <h2>Your cart is empty</h2>
          <p>Add products before proceeding to checkout.</p>
          <Link to="/products">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">

        <div className="checkout-heading">
          <h1>Checkout</h1>
          <p>Enter your delivery details to place your order.</p>
        </div>

        {error && (
          <div className="checkout-error" role="alert">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="checkout-layout"
        >

          {/* DELIVERY FORM */}
          <div className="checkout-form">

            <section className="checkout-section">
              <h2>Delivery Information</h2>

              <label>Full Name</label>
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />

              <label>Mobile Number</label>
              <input
                name="mobile"
                type="tel"
                maxLength={10}
                value={formData.mobile}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                required
              />

              <label>Full Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="House number, street and area"
                required
              />

              <div className="checkout-fields-row">
                <div>
                  <label>City</label>
                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label>State</label>
                  <input
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <label>PIN Code</label>
              <input
                name="pincode"
                type="text"
                maxLength={6}
                value={formData.pincode}
                onChange={handleChange}
                placeholder="6-digit PIN code"
                required
              />
            </section>

            {/* PAYMENT METHOD */}
            <section className="checkout-section">
              <h2>Payment Method</h2>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={formData.paymentMethod === "COD"}
                  onChange={handleChange}
                />
                Cash on Delivery
              </label>

              <p>
                Pay when your order is delivered.
              </p>
            </section>

          </div>

          {/* ORDER SUMMARY */}
          <aside className="checkout-summary">
            <h2>Order Summary</h2>

            {cartItems.map((item) => (
              <div className="checkout-item" key={item.id}>
                <span>
                  {item.productName} × {item.quantity}
                </span>

                <strong>
                  ₹{Number(item.subtotal || 0).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}

            <div className="checkout-total">
              <span>Total Amount</span>
              <strong>
                ₹{totalAmount.toLocaleString("en-IN")}
              </strong>
            </div>

            <button
              type="submit"
              className="place-order-btn"
              disabled={submitting}
            >
              {submitting ? "Placing Order..." : "Place Order"}
            </button>

            <Link to="/cart" className="checkout-back">
              Return to Cart
            </Link>
          </aside>

        </form>
      </div>
    </div>
  );
}

export default Checkout;
