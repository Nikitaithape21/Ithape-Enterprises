
import React from "react";
import { Link, useParams } from "react-router-dom";
import categories from "../data/categories";
import products from "../data/products";
import "../CSS/CategoryDetails.css";

const CategoryDetails = () => {
  const { categoryId } = useParams();

  const category = categories.find(
    (item) => item.id === categoryId && item.active
  );

  if (!category) {
    return (
      <div className="category-not-found">
        <h2>Category Not Found</h2>
        <Link to="/categories">Back to Categories</Link>
      </div>
    );
  }

  const categoryProducts = products.filter(
    (product) =>
      product.categoryId === category.id ||
      product.category === category.id
  );

  return (
    <main className="category-details-page">
      <section
        className="category-details-hero"
        style={{ backgroundImage: `url(${category.image})` }}
      >
        <div className="category-details-overlay">
          <span>EXPLORE OUR COLLECTION</span>
          <h1>{category.name}</h1>
          <p>{category.description}</p>
        </div>
      </section>

      <section className="category-products-section">
        <div className="category-products-heading">
          <div>
            <span className="section-kicker">OUR PRODUCTS</span>
            <h2>{category.name}</h2>
            <p>{categoryProducts.length} products available</p>
          </div>

          <Link to="/categories">← All Categories</Link>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="category-products-grid">
            {categoryProducts.map((product) => (
              <article className="category-product-card" key={product.id}>
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </Link>

                <div className="category-product-info">
                  <h3>{product.name}</h3>

                  <strong>
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </strong>

                  <Link to={`/products/${product.id}`}>
                    View Product →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="category-empty">
            <h3>No products available yet</h3>
            <p>We are updating this category. Please check again soon.</p>
            <Link to="/products">Browse All Products</Link>
          </div>
        )}
      </section>
    </main>
  );
};

export default CategoryDetails;
