
import React from "react";
import { useWishlist } from "../context/WishlistContext";
import "../CSS/ProductCard.css";

const ProductCard = ({ product, onViewProduct }) => {
  const { wishlist, toggleWishlist } = useWishlist();

  // Check whether this product is already in wishlist
  const isWishlisted = wishlist.some(
    (item) => String(item.id) === String(product.id)
  );

  // Add or remove product from wishlist
  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!product || !product.id) {
      console.error("Invalid product:", product);
      return;
    }

    toggleWishlist(product);

    console.log("Wishlist button clicked:", product);
  };

  return (
    <div className="product-card">

      {/* Product Image */}
      <div className="product-image-container">
        <img
          src={product.image || product.imageUrl}
          alt={product.name || product.title || "Product"}
          className="product-image"
        />

        {/* Wishlist Heart Button */}
        <button
          type="button"
          className={`wishlist-btn ${
            isWishlisted ? "active" : ""
          }`}
          onClick={handleWishlist}
          aria-label={
            isWishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          title={
            isWishlisted
              ? "Remove from Wishlist"
              : "Add to Wishlist"
          }
        >
          {isWishlisted ? "♥" : "♡"}
        </button>
      </div>

      {/* Product Information */}
      <div className="product-info">

        <span className="product-category">
          {product.category || product.categoryId || "Product"}
        </span>

        <h3>{product.name || product.title}</h3>

        <p className="product-price">
          ₹{Number(product.price || 0).toLocaleString("en-IN")}
        </p>

        {/* View Product Button */}
        <button
          type="button"
          className="view-product-btn"
          onClick={() => onViewProduct?.(product)}
        >
          View Product →
        </button>

      </div>
    </div>
  );
};

export default ProductCard;
