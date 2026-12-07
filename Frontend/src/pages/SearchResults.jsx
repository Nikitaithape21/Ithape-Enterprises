
import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import products from "../data/products";
import "../CSS/SearchResults.css";

function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [sortBy, setSortBy] = useState("default");

  const filteredProducts = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) return [];

    let result = products.filter((product) => {
      const name = (product.name || "").toLowerCase();
      const description = (product.description || "").toLowerCase();
      const category = (product.category || "").toLowerCase();

      return (
        name.includes(searchTerm) ||
        description.includes(searchTerm) ||
        category.includes(searchTerm)
      );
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
  }, [query, sortBy]);

  return (
    <div className="search-results-page">
      <section className="search-results-banner">
        <span>ITHAPE ENTERPRISES</span>
        <h1>Search Results</h1>
        <p>Find the products you are looking for.</p>
      </section>

      <div className="search-results-container">
        <div className="search-results-top">
          <div>
            <h2>
              {query
                ? `Results for "${query}"`
                : "Search our products"}
            </h2>
            <p>
              {filteredProducts.length} product
              {filteredProducts.length !== 1 ? "s" : ""} found
            </p>
          </div>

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

        <form
          className="search-results-form"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="search"
            value={query}
            placeholder="Search products..."
            onChange={(e) => setSearchParams({ q: e.target.value })}
          />
        </form>

        {filteredProducts.length > 0 ? (
          <div className="search-results-grid">
            {filteredProducts.map((product) => (
              <Link
                to={`/products/${product.id}`}
                className="search-product-card"
                key={product.id}
              >
                <div className="search-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                  {product.badge && (
                    <span>{product.badge}</span>
                  )}
                </div>

                <div className="search-product-info">
                  <h3>{product.name}</h3>

                  <p>
                    {product.description ||
                      "Contact us for product information."}
                  </p>

                  <strong>
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </strong>

                  <span>View Product →</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="search-no-results">
            <div className="search-empty-icon">⌕</div>
            <h2>No products found</h2>
            <p>
              {query
                ? "Try another product name or keyword."
                : "Enter a product name to start searching."}
            </p>
            <Link to="/products">Browse All Products</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchResults;
