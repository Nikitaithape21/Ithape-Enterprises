
import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import products from "../data/products";
import categories from "../data/categories";
import "../CSS/Products.css";

function Products() {
  const [searchParams] = useSearchParams();

  const {
    wishlist,
    toggleWishlist,
  } = useWishlist();

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  // FILTER AND SORT PRODUCTS
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.categoryId === selectedCategory ||
        product.category === selectedCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        (product.name || "").toLowerCase().includes(searchText) ||
        (product.description || "").toLowerCase().includes(searchText);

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

  // WISHLIST FUNCTION
  const handleWishlist = (e, product) => {
    e.preventDefault();
    e.stopPropagation();

    const productToSave = {
      ...product,
      id: product.id ?? product._id,
    };

    if (!productToSave.id) {
      console.error("Product ID is missing:", product);
      return;
    }

    toggleWishlist(productToSave);

    console.log("Wishlist clicked:", productToSave);
  };

  // CLEAR FILTERS
  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setSortBy("default");
  };

  return (
    <div className="products-page">

      {/* PRODUCTS HERO SECTION */}
      <section className="products-banner">
        <div className="products-banner-content">
          <span>OUR COLLECTION</span>

          <h1>Our Products</h1>

          <p>
            Explore quality products for your everyday needs.
          </p>
        </div>
      </section>

      {/* PRODUCTS MAIN SECTION */}
      <main className="products-container">

        {/* SECTION HEADING */}
        <div className="products-heading">
          <div>
            <span className="products-eyebrow">
              OUR SELECTION
            </span>

            <h2>Explore Our Collection</h2>

            <p>
              Find the right products for your requirements.
            </p>
          </div>

          <div className="products-count">
            {filteredProducts.length} Products
          </div>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="products-toolbar">

          <div className="products-search">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value)
            }
            aria-label="Filter by category"
          >
            <option value="all">All Categories</option>

            {categories
              .filter((category) => category.active)
              .map((category) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.name}
                </option>
              ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
          >
            <option value="default">Sort: Default</option>
            <option value="low-high">
              Price: Low to High
            </option>
            <option value="high-low">
              Price: High to Low
            </option>
            <option value="name">
              Name: A to Z
            </option>
          </select>

        </div>

        {/* PRODUCT GRID */}
        {filteredProducts.length > 0 ? (

          <div className="products-grid">

            {filteredProducts.map((product) => {

              const categoryName =
                categories.find(
                  (category) =>
                    category.id === product.categoryId
                )?.name ||
                product.category ||
                "General";

              const productId = String(
                product.id ?? product._id
              );

              const isWishlisted = wishlist.some(
                (item) => String(item.id) === productId
              );

              return (
                <article
                  className="product-card"
                  key={productId}
                >

                  {/* PRODUCT IMAGE */}
                  <div className="product-card-image">

                    {product.badge && (
                      <span className="product-badge">
                        {product.badge}
                      </span>
                    )}

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />

                    {/* WISHLIST HEART */}
                    <button
                      type="button"
                      className={`product-wishlist-btn ${
                        isWishlisted ? "active" : ""
                      }`}
                      onClick={(e) =>
                        handleWishlist(e, product)
                      }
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

                  {/* PRODUCT INFORMATION */}
                  <div className="product-card-content">

                    <span className="product-category">
                      {categoryName}
                    </span>

                    <h3 className="product-name">
                      {product.name}
                    </h3>

                    {product.description && (
                      <p className="product-description">
                        {product.description}
                      </p>
                    )}

                    {/* PRICE */}
                    <div className="product-price-wrapper">

                      <span className="product-price">
                        ₹
                        {Number(product.price).toLocaleString(
                          "en-IN"
                        )}
                      </span>

                      {product.originalPrice && (
                        <span className="product-original-price">
                          ₹
                          {Number(
                            product.originalPrice
                          ).toLocaleString("en-IN")}
                        </span>
                      )}

                    </div>

                    {/* VIEW PRODUCT */}
                    <Link
                      to={`/products/${product.id}`}
                      className="product-view-btn"
                    >
                      View Product →
                    </Link>

                  </div>

                </article>
              );
            })}

          </div>

        ) : (

          <div className="products-empty">
            <h3>No Products Found</h3>

            <p>
              Try another search or select a different category.
            </p>

            <button onClick={clearFilters}>
              Clear Filters
            </button>
          </div>

        )}

      </main>
    </div>
  );
}

export default Products;
