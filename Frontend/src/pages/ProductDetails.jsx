
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { productService, cartService } from "../services/apiService";
import "../CSS/ProductDetails.css";

function ProductDetails() {
  const navigate = useNavigate();
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [error, setError] = useState("");

  // Fetch product details from backend
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await productService.getById(productId);

        // Map backend response to existing UI structure
        setProduct({
          ...data,
          id: data.id,
          name: data.name,
          image: data.imageUrl || data.image,
          price: data.price,
          originalPrice: data.mrp || data.originalPrice,
          category: data.category?.name || data.category,
          categoryId: data.category?.id || data.categoryId,
          badge: data.featured ? "Featured" : data.badge,
          description: data.description,
        });
      } catch (err) {
        console.error("Failed to fetch product:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load product details. Please try again."
        );
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  // Add product to backend cart
  const addToCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setAddingToCart(true);
      setMessage("");
      setError("");

      await cartService.addItem(product.id, quantity);

      setMessage("Product added to your cart successfully!");
    } catch (err) {
      console.error("Add to cart failed:", err);

      setError(
        err.response?.data?.message ||
        "Unable to add product to cart. Please try again."
      );
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="product-not-found">
        <h2>Loading Product...</h2>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>{error || "Sorry, this product is currently unavailable."}</p>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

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
            <img
              src={product.image}
              alt={product.name}
            />

            {product.badge && (
              <span className="details-badge">
                {product.badge}
              </span>
            )}
          </div>

          <div className="product-details-info">

            <span className="details-category">
              {product.category || "General"}
            </span>

            <h1>{product.name}</h1>

            <div className="details-price">
              ₹{Number(product.price).toLocaleString("en-IN")}

              {product.originalPrice &&
                Number(product.originalPrice) > Number(product.price) && (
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
                  disabled={addingToCart}
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  onClick={() =>
                    setQuantity((previous) => previous + 1)
                  }
                  aria-label="Increase quantity"
                  disabled={addingToCart}
                >
                  +
                </button>
              </div>
            </div>

            <button
              className="details-add-cart"
              onClick={addToCart}
              disabled={addingToCart}
            >
              {addingToCart ? "Adding..." : "Add to Cart"}
            </button>

            {message && (
              <>
                <p className="cart-success-message">
                  {message}
                </p>

                <button
                  className="cart-success-goto-cart"
                  onClick={() => navigate("/cart")}
                >
                  Go To Cart
                </button>
              </>
            )}

            {error && (
              <p className="cart-success-message" role="alert">
                {error}
              </p>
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
