
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "../CSS/Cart.css";
import CartItem from "../components/CartItem";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // LOAD CART FROM LOCAL STORAGE
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(savedCart);
  }, []);

  // UPDATE CART AND LOCAL STORAGE
  const updateCart = (updatedItems) => {
    setCartItems(updatedItems);
    localStorage.setItem("cart", JSON.stringify(updatedItems));
  };

  const checkUserLoggedIn = () => {
    const user = localStorage.getItem("user");
    if (user) {
      // User is logged in, proceed to checkout
      navigate("/checkout");
    } else {
      // User is not logged in, redirect to login page
      navigate("/login");
    }
  };

  // INCREASE QUANTITY
  const increaseQuantity = (id) => {
    const updatedItems = cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: Number(item.quantity || 1) + 1 }
        : item
    );

    updateCart(updatedItems);
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (id) => {
    const updatedItems = cartItems
      .map((item) =>
        item.id === id
          ? { ...item, quantity: Number(item.quantity || 1) - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(updatedItems);
  };

  // REMOVE PRODUCT
  const removeItem = (id) => {
    const updatedItems = cartItems.filter(
      (item) => item.id !== id
    );

    updateCart(updatedItems);
  };

  // TOTAL NUMBER OF ITEMS
  const totalItems = cartItems.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  // TOTAL PRICE
  const totalAmount = cartItems.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  return (
    <div className="cart-page">

      <div className="cart-container">

        {/* CART HEADER */}
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <p>
            Review your selected products before checkout.
          </p>
        </div>

        {cartItems.length > 0 ? (

          <div className="cart-layout">

            {/* PRODUCT GRID */}
            <div className="cart-items-section">

              <h2 className="cart-items-title">
                Your Cart Items ({totalItems})
              </h2>

              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  increaseQuantity={increaseQuantity}
                  decreaseQuantity={decreaseQuantity}
                  onRemove={removeItem}
                />
              ))}

            </div>

            {/* ORDER SUMMARY BELOW PRODUCTS */}
            <div className="cart-summary">

              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Total Products</span>
                <strong>{cartItems.length}</strong>
              </div>

              <div className="summary-row">
                <span>Total Items</span>
                <strong>{totalItems}</strong>
              </div>

              <div className="summary-row">
                <span>Delivery Charges</span>
                <strong>To be confirmed</strong>
              </div>

              <div className="summary-total">
                <span>Total Amount</span>
                <strong>
                  ₹{totalAmount.toLocaleString("en-IN")}
                </strong>
              </div>

              <div className="cart-summary-actions">

                <button
                  onClick={() => checkUserLoggedIn()}
                  className="checkout-btn"
                >
                  Proceed to Checkout →
                </button>

                <Link
                  to="/products"
                  className="continue-shopping"
                >
                  Continue Shopping
                </Link>

              </div>

            </div>

          </div>

        ) : (

          /* EMPTY CART */
          <div className="empty-cart">

            <div className="empty-cart-icon">
              🛒
            </div>

            <h2>Your Cart is Empty</h2>

            <p>
              You haven't added any products to your cart yet.
              Explore our products and find what you need.
            </p>

            <Link
              to="/products"
              className="empty-cart-btn"
            >
              Start Shopping
            </Link>

          </div>

        )}

      </div>

    </div>
  );
}

export default Cart;
