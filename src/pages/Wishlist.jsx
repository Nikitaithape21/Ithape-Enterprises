
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../CSS/Wishlist.css";

function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    const savedWishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );
    setWishlistItems(savedWishlist);
  }, []);

  const updateWishlist = (items) => {
    setWishlistItems(items);
    localStorage.setItem("wishlist", JSON.stringify(items));
  };

  const removeItem = (id) => {
    updateWishlist(
      wishlistItems.filter((item) => item.id !== id)
    );
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to your cart!");
  };

  return (
    <div className="wishlist-page">
      <div className="wishlist-container">
        <div className="wishlist-heading">
          <div>
            <h1>My Wishlist</h1>
            <p>Your favourite products, all in one place.</p>
          </div>

          <span>{wishlistItems.length} Saved Items</span>
        </div>

        {wishlistItems.length > 0 ? (
          <div className="wishlist-grid">
            {wishlistItems.map((product) => (
              <div className="wishlist-card" key={product.id}>
                <Link to={`/products/${product.id}`}>
                  <div className="wishlist-image">
                    <img
                      src={product.image}
                      alt={product.name}
                    />
                  </div>
                </Link>

                <div className="wishlist-info">
                  <h3>{product.name}</h3>

                  <strong>
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </strong>

                  <div className="wishlist-actions">
                    <button
                      className="wishlist-cart-btn"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>

                    <button
                      className="wishlist-remove-btn"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="wishlist-empty">
            <div className="wishlist-empty-icon">♡</div>
            <h2>Your Wishlist is Empty</h2>
            <p>
              Save your favourite products here and find them easily
              whenever you need them.
            </p>
            <Link to="/products">Explore Products</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
