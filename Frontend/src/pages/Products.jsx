
import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import {
    productService,
    categoryService,
} from "../services/apiService";
import "../CSS/Products.css";

function Products() {
    const [searchParams] = useSearchParams();

    const { wishlist, toggleWishlist } = useWishlist();

    // DATABASE DATA
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    // UI STATES
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // FILTER STATES
    const [selectedCategory, setSelectedCategory] = useState(
        searchParams.get("category") || "all"
    );

    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("default");

    // ========================================
    // FETCH PRODUCTS AND CATEGORIES FROM DATABASE
    // ========================================
    useEffect(() => {
        let isMounted = true;

        const fetchData = async () => {
            try {
                setLoading(true);
                setError("");

                const [productData, categoryData] =
                    await Promise.all([
                        productService.getAll(),
                        categoryService.getAll(),
                    ]);

                if (!isMounted) return;

                setProducts(
                    Array.isArray(productData) ? productData : []
                );

                setCategories(
                    Array.isArray(categoryData) ? categoryData : []
                );

            } catch (err) {
                console.error("Failed to fetch products:", err);

                if (isMounted) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load products. Please try again."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, []);

    // ========================================
    // FILTER AND SORT DATABASE PRODUCTS
    // ========================================
    const filteredProducts = useMemo(() => {
        let result = products.filter((product) => {

            const matchesCategory =
                selectedCategory === "all" ||
                String(product.categoryId) ===
                    String(selectedCategory);

            const searchText = search.trim().toLowerCase();

            const matchesSearch =
                (product.name || "")
                    .toLowerCase()
                    .includes(searchText) ||

                (product.description || "")
                    .toLowerCase()
                    .includes(searchText) ||

                (product.sku || "")
                    .toLowerCase()
                    .includes(searchText);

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
    }, [products, selectedCategory, search, sortBy]);

    // ========================================
    // WISHLIST FUNCTION
    // ========================================
    const handleWishlist = (e, product) => {
        e.preventDefault();
        e.stopPropagation();

        const productToSave = {
            ...product,
            id: product.id,
        };

        if (!productToSave.id) {
            console.error("Product database ID is missing:", product);
            return;
        }

        toggleWishlist(productToSave);
    };

    // ========================================
    // CLEAR FILTERS
    // ========================================
    const clearFilters = () => {
        setSearch("");
        setSelectedCategory("all");
        setSortBy("default");
    };

    // ========================================
    // LOADING STATE
    // ========================================
    if (loading) {
        return (
            <div className="products-page">
                <section className="products-banner">
                    <div className="products-banner-content">
                        <span>OUR COLLECTION</span>
                        <h1>Our Products</h1>
                        <p>Explore quality products for your everyday needs.</p>
                    </div>
                </section>

                <main className="products-container">
                    <div className="products-empty">
                        <h3>Loading Products...</h3>
                        <p>Please wait while we fetch products from our database.</p>
                    </div>
                </main>
            </div>
        );
    }

    // ========================================
    // ERROR STATE
    // ========================================
    if (error) {
        return (
            <div className="products-page">
                <section className="products-banner">
                    <div className="products-banner-content">
                        <span>OUR COLLECTION</span>
                        <h1>Our Products</h1>
                    </div>
                </section>

                <main className="products-container">
                    <div className="products-empty">
                        <h3>Unable to Load Products</h3>
                        <p>{error}</p>

                        <button
                            type="button"
                            onClick={() => window.location.reload()}
                        >
                            Try Again
                        </button>
                    </div>
                </main>
            </div>
        );
    }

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
                            .filter(
                                (category) =>
                                    category.active &&
                                    !category.deleted
                            )
                            .map((category) => (
                                <option
                                    key={category.id}
                                    value={String(category.id)}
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
                                product.categoryName || "General";

                            const productId = String(product.id);

                            const isWishlisted = wishlist.some(
                                (item) =>
                                    String(item.id) === productId
                            );

                            return (
                                <article
                                    className="product-card"
                                    key={productId}
                                >

                                    {/* PRODUCT IMAGE */}
                                    <div className="product-card-image">

                                        {product.featured && (
                                            <span className="product-badge">
                                                Featured
                                            </span>
                                        )}

                                        <img
                                            src={product.imageUrl}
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
                                                {Number(
                                                    product.price
                                                ).toLocaleString("en-IN")}
                                            </span>

                                            {product.mrp &&
                                                Number(product.mrp) >
                                                    Number(product.price) && (
                                                    <span className="product-original-price">
                                                        ₹
                                                        {Number(
                                                            product.mrp
                                                        ).toLocaleString("en-IN")}
                                                    </span>
                                                )}

                                        </div>

                                        {/* STOCK STATUS */}
                                        <div className="product-stock">
                                            {product.stockQuantity > 0 ? (
                                                <span>
                                                    In Stock: {product.stockQuantity}
                                                </span>
                                            ) : (
                                                <span>
                                                    Out of Stock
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
                            {products.length === 0
                                ? "No products are currently available in our database."
                                : "Try another search or select a different category."}
                        </p>

                        <button
                            type="button"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>
                    </div>

                )}

            </main>
        </div>
    );
}

export default Products;
