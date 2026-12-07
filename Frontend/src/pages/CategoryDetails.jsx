
import React from "react";
import { Link, useParams, useLocation } from "react-router-dom";

import categories from "../data/categories";
import products from "../data/products";
import "../CSS/CategoryDetails.css";

const CATEGORY_ALIASES = {
  "asian-paints": "paints",
};

const CATEGORY_GROUPS = {
  agriculture: ["agriculture", "water-pumps"],
};

const CategoryDetails = () => {
  const { categoryId } = useParams();
  const location = useLocation();

  const isProductsPage = location.pathname.endsWith("/products");

  const actualCategoryId =
    CATEGORY_ALIASES[categoryId] || categoryId;

  const category = categories.find(
    (item) => item.id === actualCategoryId && item.active
  );

  if (!category) {
    return (
      <div className="category-not-found">
        <h2>Category Not Found</h2>
        <Link to="/categories">Back to Categories</Link>
      </div>
    );
  }

  // Get category IDs, including related categories
  const relatedCategoryIds =
    CATEGORY_GROUPS[actualCategoryId] || [actualCategoryId];

  // Get all products belonging to this category
  const categoryProducts = products.filter((product) => {
    const productCategory = String(
      product.categoryId || product.category || ""
    ).toLowerCase();

    return relatedCategoryIds.includes(productCategory);
  });

  // Featured products
  const featuredProducts = categoryProducts
    .filter((product) => product.featured)
    .slice(0, 4);

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  // Reusable Product Card
  const ProductCard = ({ product }) => (
    <article className="category-product-card">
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
          ₹{formatPrice(product.price)}
        </strong>

        <Link to={`/products/${product.id}`}>
          View Product →
        </Link>
      </div>
    </article>
  );

  // CATEGORY PRODUCTS PAGE
  if (isProductsPage) {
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

            {actualCategoryId === "agriculture" && (
              <p>
                Water Pumps, Agricultural Machinery, Farming
                Equipment, Pipes and Irrigation Products.
              </p>
            )}
          </div>
        </section>

        <section className="category-products-section">
          <div className="category-products-heading">
            <div>
              <span className="section-kicker">
                OUR COLLECTION
              </span>

              <h2>
                {category.name} Products
              </h2>

              <p>
                {categoryProducts.length} products available
              </p>
            </div>

            <Link to={`/categories/${categoryId}`}>
              ← Category Home
            </Link>
          </div>

          {categoryProducts.length > 0 ? (
            <div className="category-products-grid">
              {categoryProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="category-empty">
              <h3>No products available yet</h3>

              <p>
                We are updating this category. Please check again soon.
              </p>

              <Link to="/products">
                Browse All Products
              </Link>
            </div>
          )}
        </section>
      </main>
    );
  }

  // CATEGORY HOME PAGE
  return (
    <main className="category-home-page">
      {/* Hero Banner */}
      <section
        className="category-home-hero"
        style={{ backgroundImage: `url(${category.image})` }}
      >
        <div className="category-home-overlay">
          <span>WELCOME TO ITHAPE ENTERPRISES</span>

          <h1>{category.name}</h1>

          <p>{category.description}</p>

          <Link
            to={`/categories/${categoryId}/products`}
            className="category-hero-button"
          >
            Explore Products →
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section className="category-intro-section">
        <span className="section-kicker">
          DISCOVER OUR COLLECTION
        </span>

        <h2>
          Everything You Need in {category.name}
        </h2>

        <p>
          Explore our carefully selected collection of{" "}
          {category.name.toLowerCase()} products at Ithape Enterprises.
          Find quality products for your home, business and everyday needs.
        </p>
      </section>

      {/* Featured Products */}
      <section className="category-featured-section">
        <div className="category-section-heading">
          <div>
            <span className="section-kicker">
              HANDPICKED FOR YOU
            </span>

            <h2>Featured Products</h2>

            <p>
              Explore popular products in this category.
            </p>
          </div>

          <Link
            to={`/categories/${categoryId}/products`}
            className="category-view-all"
          >
            View All Products →
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="category-products-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="category-empty">
            <h3>Products coming soon</h3>
            <p>
              We are updating this category.
            </p>
          </div>
        )}
      </section>

      {/* Explore All Products */}
      <section className="category-explore-section">
        <div>
          <span className="section-kicker">
            ITHAPE ENTERPRISES
          </span>

          <h2>
            Explore Our {category.name} Collection
          </h2>

          <p>
            Discover our complete range of products and find
            the right products for your requirements.
          </p>
        </div>

        <Link
          to={`/categories/${categoryId}/products`}
          className="category-explore-button"
        >
          Browse All Products →
        </Link>
      </section>
    </main>
  );
};

export default CategoryDetails;
