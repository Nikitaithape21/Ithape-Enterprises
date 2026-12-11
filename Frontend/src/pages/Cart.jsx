
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "../CSS/Cart.css";
import CartItem from "../components/CartItem";
import { cartService } from "../services/apiService";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingItemId, setUpdatingItemId] = useState(null);

  const navigate = useNavigate();

  // UPDATE UI FROM BACKEND CART RESPONSE
  const updateCartState = (cart) => {
    const items = Array.isArray(cart?.items) ? cart.items : [];

    setCartItems(items);
    setTotalItems(Number(cart?.totalItems) || 0);
    setTotalAmount(Number(cart?.totalAmount) || 0);
  };

  // FETCH CART FROM DATABASE
  const fetchCart = async () => {
    try {
      setLoading(true);
      setError("");

      const cart = await cartService.getCart();
      updateCartState(cart);
    } catch (err) {
      console.error("Failed to load cart:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data?.detail ||
        "Unable to load your cart. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      setLoading(false);
      navigate("/login");
      return;
    }

    fetchCart();
  }, []);

  // INCREASE QUANTITY
  const increaseQuantity = async (itemId) => {
    const item = cartItems.find(
      (cartItem) => cartItem.id === itemId
    );

    if (!item) return;

    if (item.quantity >= item.stockQuantity) {
      setError("You cannot add more than the available stock.");
      return;
    }

    try {
      setUpdatingItemId(itemId);
      setError("");

      const cart = await cartService.updateItem(
        itemId,
        item.quantity + 1
      );

      updateCartState(cart);
    } catch (err) {
      console.error("Quantity update failed:", err);

      setError(
        err.response?.data?.message ||
        "Unable to update quantity."
      );
    } finally {
      setUpdatingItemId(null);
    }
  };

  // DECREASE QUANTITY
  const decreaseQuantity = async (itemId) => {
    const item = cartItems.find(
      (cartItem) => cartItem.id === itemId
    );

    if (!item || item.quantity <= 1) return;

    try {
      setUpdatingItemId(itemId);
      setError("");

      const cart = await cartService.updateItem(
        itemId,
        item.quantity - 1
      );

      updateCartState(cart);
    } catch (err) {
      console.error("Quantity update failed:", err);

      setError(
        err.response?.data?.message ||
        "Unable to update quantity."
      );
    } finally {
      setUpdatingItemId(null);
    }
  };

  // REMOVE PRODUCT
  const removeItem = async (itemId) => {
    try {
      setUpdatingItemId(itemId);
      setError("");

      const cart = await cartService.removeItem(itemId);
      updateCartState(cart);
    } catch (err) {
      console.error("Remove item failed:", err);

      setError(
        err.response?.data?.message ||
        "Unable to remove this product."
      );
    } finally {
      setUpdatingItemId(null);
    }
  };

  // CHECKOUT
  const checkUserLoggedIn = () => {
    if (localStorage.getItem("token")) {
      navigate("/checkout");
    } else {
      navigate("/login");
    }
  };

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

        {/* LOADING */}
        {loading ? (
          <div className="empty-cart">
            <h2>Loading your cart...</h2>
          </div>
        ) : error && cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Unable to Load Cart</h2>
            <p>{error}</p>
            <button
              className="empty-cart-btn"
              onClick={fetchCart}
            >
              Try Again
            </button>
          </div>
        ) : cartItems.length > 0 ? (

          <div className="cart-layout">

            {/* PRODUCT GRID */}
            <div className="cart-items-section">
              <h2 className="cart-items-title">
                Your Cart Items ({totalItems})
              </h2>

              {error && (
                <p role="alert">{error}</p>
              )}

              {cartItems.map((item) => (
                <div key={item.id}>
                  <CartItem
                    item={item}
                    increaseQuantity={increaseQuantity}
                    decreaseQuantity={decreaseQuantity}
                    onRemove={removeItem}
                  />

                  {updatingItemId === item.id && (
                    <small>Updating...</small>
                  )}
                </div>
              ))}
            </div>

            {/* ORDER SUMMARY */}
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
                  onClick={checkUserLoggedIn}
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
