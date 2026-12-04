
import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import products from "../data/products";
import categories from "../data/categories";
import "../CSS/Products.css";

function Products() {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.categoryId === selectedCategory ||
        product.category === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        (product.description || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sortBy === "low-high") {
      result = [...result].sort(
        (a, b) => Number(a.price) - Number(b.price)
      );
    } else if (sortBy === "high-low") {
      result = [...result].sort(
        (a, b) => Number(b.price) - Number(a.price)
      );
    } else if (sortBy === "name") {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return result;
  }, [selectedCategory, search, sortBy]);

  return (
    <div className="products-page">
      <section className="products-banner">
        <div>
          <span>ITHAPE ENTERPRISES</span>
          <h1>Our Products</h1>
          <p>Explore quality products for your everyday needs.</p>
        </div>
      </section>

      <div className="products-container">
        <div className="products-heading">
          <div>
            <h2>Explore Our Collection</h2>
            <p>Find the right products for your requirements.</p>
          </div>
          <span>{filteredProducts.length} Products</span>
        </div>

        <div className="products-toolbar">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories
              .filter((category) => category.active)
              .map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Sort: Default</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <Link
                to={`/products/${product.id}`}
                className="product-card"
                key={product.id}
              >
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                  {product.badge && (
                    <span className="product-badge">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="product-info">
                  <span className="product-category">
                    {categories.find(
                      (category) =>
                        category.id === product.categoryId
                    )?.name || product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <div className="product-price">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                    {product.originalPrice && (
                      <del>
                        ₹
                        {Number(product.originalPrice).toLocaleString(
                          "en-IN"
                        )}
                      </del>
                    )}
                  </div>

                  <span className="view-product">
                    View Product →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="products-empty">
            <h3>No products found</h3>
            <p>Try another search or select a different category.</p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("all");
                setSortBy("default");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
