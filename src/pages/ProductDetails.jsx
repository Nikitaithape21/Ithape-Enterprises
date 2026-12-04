
import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import products from "../data/products";
import categories from "../data/categories";
import "../CSS/ProductDetails.css";

function ProductDetails() {
  const navigate = useNavigate();
  const { productId } = useParams();
  const product = products.find(
    (item) => String(item.id) === String(productId)
  );

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>Sorry, this product is currently unavailable.</p>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  const category = categories.find(
    (item) => item.id === product.categoryId
  );

  const addToCart = () => {
    const existingCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingItem = existingCart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      existingCart.push({
        ...product,
        quantity,
      });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    setMessage("Product added to your cart successfully!");
  };

  return (
    <div className="product-details-page">
      <div className="product-details-container">
        <div className="product-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          <span>{product.name}</span>
        </div>

        <div className="product-details-card">
          <div className="product-details-image">
            <img src={product.image} alt={product.name} />
            {product.badge && (
              <span className="details-badge">{product.badge}</span>
            )}
          </div>

          <div className="product-details-info">
            <span className="details-category">
              {category?.name || product.category}
            </span>

            <h1>{product.name}</h1>

            <div className="details-price">
              ₹{Number(product.price).toLocaleString("en-IN")}
              {product.originalPrice && (
                <del>
                  ₹
                  {Number(product.originalPrice).toLocaleString("en-IN")}
                </del>
              )}
            </div>

            <p className="details-description">
              {product.description ||
                "Contact us for more information about this product."}
            </p>

            <div className="details-divider"></div>

            <div className="quantity-section">
              <label>Quantity</label>
              <div className="quantity-control">
                <button
                  onClick={() =>
                    setQuantity((previous) => Math.max(1, previous - 1))
                  }
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  onClick={() => setQuantity((previous) => previous + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <button className="details-add-cart" onClick={addToCart}>
              Add to Cart
            </button>

            {message && (
              <>
                <p className="cart-success-message">{message}</p>
                <button className="cart-success-goto-cart" onClick={()=>navigate("/cart")}>Go To Cart</button>
              </>
            )}

            <div className="product-benefits">
              <p>✓ Quality products</p>
              <p>✓ Shop pickup available</p>
              <p>✓ Contact us for product availability</p>
            </div>

            <div className="product-contact">
              Need help with this product?
              <Link to="/contact"> Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
