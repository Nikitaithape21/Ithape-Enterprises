
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import categories from "../data/categories";
import "../CSS/Home.css";

// SPECIAL OFFERS
const offers = [
  {
    title: "Upgrade Your Home",
    subtitle: "Discover quality electronics at great prices.",
    button: "Shop Electronics",
    link: "/products?category=electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1400",
  },
  {
    title: "Bring Colours to Life",
    subtitle: "Explore paints and colours for every space.",
    button: "Explore Paints",
    link: "/products?category=paints",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1400",
  },
  {
    title: "Power Your Agriculture",
    subtitle: "Reliable pumps and motors for your needs.",
    button: "Shop Pumps",
    link: "/products?category=water-pumps",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400",
  },
];

// SHOP BY PROJECT
const projects = [
  {
    title: "Paint a Room",
    description: "Give your home a fresh new look.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700",
    link: "/products?category=paints",
  },
  {
    title: "Water Pump Setup",
    description: "Find pumps for your water requirements.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=700",
    link: "/products?category=water-pumps",
  },
  {
    title: "Plumbing Essentials",
    description: "Products for everyday plumbing needs.",
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=700",
    link: "/products?category=plumbing",
  },
  {
    title: "Farming Solutions",
    description: "Explore agricultural equipment and supplies.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700",
    link: "/products?category=agriculture",
  },
];

// FEATURED PRODUCTS
const featuredProducts = [
  {
    id: "P001",
    name: "Premium Electrical Wire",
    category: "Electronics",
    price: 850,
    oldPrice: 1000,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700",
    tag: "Popular",
  },
  {
    id: "P003",
    name: "Interior Wall Paint",
    category: "Paints & Colours",
    price: 1250,
    oldPrice: 1450,
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=700",
    tag: "Best Seller",
  },
  {
    id: "P005",
    name: "Water Pump Motor",
    category: "Water Pumps",
    price: 4500,
    oldPrice: 5000,
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700",
    tag: "Featured",
  },
  {
    id: "P007",
    name: "Agriculture Equipment",
    category: "Agriculture",
    price: 2200,
    oldPrice: 2500,
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0b2f2e?w=700",
    tag: "Popular",
  },
];

// NEW ARRIVALS
const newArrivals = [
  {
    id: "P002",
    name: "Modern Electrical Accessories",
    category: "Electronics",
    price: 650,
    image: "https://images.unsplash.com/photo-1558008258-3256797b43f3?w=700",
  },
  {
    id: "P004",
    name: "Decorative Paint Collection",
    category: "Paints & Colours",
    price: 950,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=700",
  },
  {
    id: "P008",
    name: "Agriculture Water Pipe",
    category: "Agriculture",
    price: 1100,
    image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=700",
  },
  {
    id: "P006",
    name: "Agricultural Water Pump",
    category: "Water Pumps",
    price: 5200,
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=700",
  },
];

const Home = () => {
  const [activeOffer, setActiveOffer] = useState(0);

  // Load wishlist from localStorage when Home page opens
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist") || "[]");
    } catch {
      return [];
    }
  });

  // AUTOMATIC OFFER SLIDER
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveOffer((current) => (current + 1) % offers.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // ADD OR REMOVE FROM WISHLIST
  const toggleWishlist = (product) => {
    setWishlistItems((current) => {
      const exists = current.some((item) => item.id === product.id);

      const updatedWishlist = exists
        ? current.filter((item) => item.id !== product.id)
        : [...current, product];

      // Save updated wishlist for the Wishlist page
      localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));

      return updatedWishlist;
    });
  };

  // ADD TO CART
  const addToCart = (product) => {
    const existingCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        { ...product, quantity: 1 },
      ];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    alert(`${product.name} added to cart!`);
  };

  // PRODUCT CARD
  const renderProduct = (product) => {
    const isWishlisted = wishlistItems.some(
      (item) => item.id === product.id
    );

    return (
      <div className="home-product-card" key={product.id}>
        <div className="home-product-image">

          {product.tag && (
            <span className="product-tag">{product.tag}</span>
          )}

          <button
            className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
            onClick={() => toggleWishlist(product)}
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            title={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
          >
            {isWishlisted ? "♥" : "♡"}
          </button>

          <Link to={`/products/${product.id}`}>
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
            />
          </Link>
        </div>

        <div className="home-product-info">
          <span className="product-category">
            {product.category}
          </span>

          <h3>{product.name}</h3>

          <div className="product-price">
            <strong>
              ₹{product.price.toLocaleString("en-IN")}
            </strong>

            {product.oldPrice && (
              <del>
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </del>
            )}
          </div>

          <button
            className="add-cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    );
  };

  return (
    <main className="home-page">

      {/* SPECIAL OFFERS SLIDER */}
      <section className="offer-slider">
        {offers.map((offer, index) => (
          <div
            className={`offer-slide ${
              activeOffer === index ? "active" : ""
            }`}
            key={offer.title}
            style={{ backgroundImage: `url(${offer.image})` }}
          >
            <div className="offer-overlay">
              <div className="offer-content">
                <span className="offer-label">
                  SPECIAL OFFERS
                </span>

                <h1>{offer.title}</h1>

                <p>{offer.subtitle}</p>

                <Link to={offer.link} className="offer-button">
                  {offer.button} <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        ))}

        <div className="offer-dots">
          {offers.map((_, index) => (
            <button
              key={index}
              className={activeOffer === index ? "active" : ""}
              onClick={() => setActiveOffer(index)}
              aria-label={`Go to offer ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* SHOP BY PROJECT */}
      <section className="home-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">GET STARTED</span>
            <h2>Shop by Project</h2>
            <p>
              Everything you need to complete your next project.
            </p>
          </div>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <Link
              to={project.link}
              className="project-card"
              key={project.title}
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />

              <div className="project-card-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span>Explore Project →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="home-section category-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              EXPLORE OUR STORE
            </span>

            <h2>Shop by Category</h2>

            <p>
              Find the right products for your home, business and farm.
            </p>
          </div>

          <Link to="/categories" className="view-all-link">
            View All Categories →
          </Link>
        </div>

        <div className="home-category-grid">
          {categories
            .filter(
              (category) => category.active && category.featured
            )
            .map((category) => (
              <Link
                to={`/categories/${category.id}`}
                className="home-category-card"
                key={category.id}
              >
                <div className="home-category-image">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                  />
                </div>

                <div className="home-category-info">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span>Shop Now →</span>
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="home-section products-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">OUR SELECTION</span>
            <h2>Featured Products</h2>
            <p>
              Popular products selected for quality and value.
            </p>
          </div>

          <Link to="/products" className="view-all-link">
            View All Products →
          </Link>
        </div>

        <div className="home-product-grid">
          {featuredProducts.map(renderProduct)}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="home-section new-arrivals-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">JUST ARRIVED</span>
            <h2>New Arrivals</h2>
            <p>
              Discover more products from our store.
            </p>
          </div>

          <Link to="/products" className="view-all-link">
            Explore More →
          </Link>
        </div>

        <div className="home-product-grid">
          {newArrivals.map(renderProduct)}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-choose-section">
        <div className="why-choose-heading">
          <span className="section-kicker">
            THE ITHAPE ADVANTAGE
          </span>

          <h2>Why Choose Ithape Enterprises?</h2>

          <p>
            We focus on quality products, helpful service and dependable
            solutions for every customer.
          </p>
        </div>

        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">✓</div>
            <h3>Quality Products</h3>
            <p>
              Carefully selected products for your everyday needs.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">₹</div>
            <h3>Value for Money</h3>
            <p>
              Practical choices at competitive prices.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">★</div>
            <h3>Customer Support</h3>
            <p>
              Friendly assistance to help you choose the right product.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">⌂</div>
            <h3>Local Store</h3>
            <p>
              Visit our store and explore our product collection.
            </p>
          </div>
        </div>
      </section>

      {/* VISIT OUR STORE */}
      <section className="visit-store-section">
        <div className="visit-store-content">
          <span className="section-kicker">
            WE WELCOME YOU
          </span>

          <h2>Visit Our Store</h2>

          <p>
            Looking for the right product? Visit Ithape Enterprises
            for electronics, paints, pumps, motors and agricultural
            essentials.
          </p>

          <Link to="/contact" className="visit-store-button">
            Contact Us →
          </Link>
        </div>

        <div className="visit-store-image">
          <img
            src="https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=1000"
            alt="Retail store"
            loading="lazy"
          />
        </div>
      </section>

    </main>
  );
};

export default Home;
