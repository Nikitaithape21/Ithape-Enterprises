
import React from "react";
import { Link } from "react-router-dom";
import products from "../../data/products";
import "../../CSS/categories/WaterPumpsHome.css";

const pumpCategories = [
  {
    title: "Agricultural Water Pumps",
    description: "Pumps for farms, irrigation and agricultural water supply.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700",
  },
  {
    title: "Domestic Water Pumps",
    description: "Water pumping solutions for homes and buildings.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700",
  },
  {
    title: "Electric Motors",
    description: "Electric motors for different water pumping applications.",
    image:
      "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=700",
  },
  {
    title: "Submersible Pumps",
    description: "Pumping solutions for suitable borewell applications.",
    image:
      "https://images.unsplash.com/photo-1548337138-e87d889cc369?w=700",
  },
  {
    title: "Centrifugal Pumps",
    description: "Pump solutions for water transfer and supply.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=700",
  },
  {
    title: "Pump Accessories",
    description: "Useful accessories and supporting pump components.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=700",
  },
];

const pumpApplications = [
  {
    icon: "🌾",
    title: "Agricultural Use",
    description:
      "Water pumping solutions for farms, irrigation and agricultural activities.",
  },
  {
    icon: "🏠",
    title: "Home Water Supply",
    description:
      "Pumping solutions for household water storage and distribution.",
  },
  {
    icon: "🏭",
    title: "Commercial Use",
    description:
      "Water pumps and motors for suitable commercial applications.",
  },
  {
    icon: "⚙️",
    title: "Motor Solutions",
    description:
      "Electric motor options for different pumping requirements.",
  },
];

const WaterPumpsHome = () => {
  const pumpProducts = Array.isArray(products)
    ? products.filter((product) => {
        const category = String(
          product.categoryId || product.category || ""
        ).toLowerCase();

        return category === "water-pumps";
      })
    : [];

  const featuredProducts = pumpProducts.filter(
    (product) => product.featured
  );

  const displayedProducts = (
    featuredProducts.length > 0
      ? featuredProducts
      : pumpProducts
  ).slice(0, 6);

  return (
    <main className="water-pumps-page">

      {/* HERO */}
      <section className="water-pumps-hero">
        <div className="water-pumps-hero-overlay">
          <div className="water-pumps-hero-content">
            <span className="water-pumps-tag">
              ITHAPE ENTERPRISES
            </span>

            <h1>
              Reliable Water Pumps.
              <span> Powerful Motors.</span>
            </h1>

            <p>
              Explore quality water pumps, electric motors and
              water-supply solutions for agricultural, domestic
              and commercial requirements.
            </p>

            <div className="water-pumps-hero-buttons">
              <Link
                to="/categories/water-pumps/products"
                className="water-pumps-primary-btn"
              >
                Explore Products
              </Link>

              <Link
                to="/contact"
                className="water-pumps-secondary-btn"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="water-pumps-section">
        <div className="water-pumps-section-heading">
          <span>OUR COLLECTION</span>
          <h2>Water Pumps & Motors</h2>
          <p>
            Find suitable pumping solutions for your different
            water supply requirements.
          </p>
        </div>

        <div className="water-pumps-category-grid">
          {pumpCategories.map((category, index) => (
            <Link
              to="/categories/water-pumps/products"
              className="water-pumps-category-card"
              key={index}
            >
              <div className="water-pumps-category-image">
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                />
              </div>

              <div className="water-pumps-category-info">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <span>Explore Products →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="water-pumps-applications">
        <div className="water-pumps-section-heading">
          <span>OUR SOLUTIONS</span>
          <h2>Solutions for Every Requirement</h2>
          <p>
            Water pumping solutions for different applications.
          </p>
        </div>

        <div className="water-pumps-applications-grid">
          {pumpApplications.map((item, index) => (
            <div
              className="water-pumps-application-card"
              key={index}
            >
              <div className="water-pumps-application-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="water-pumps-section">
        <div className="water-pumps-product-heading">
          <div>
            <span>SHOP OUR COLLECTION</span>
            <h2>Featured Water Pumps & Motors</h2>
            <p>
              Explore available water pump products from
              Ithape Enterprises.
            </p>
          </div>

          <Link
            to="/categories/water-pumps/products"
            className="water-pumps-view-all"
          >
            View All Products →
          </Link>
        </div>

        {displayedProducts.length > 0 ? (
          <div className="water-pumps-product-grid">
            {displayedProducts.map((product) => (
              <Link
                to={`/products/${product.id}`}
                className="water-pumps-product-card"
                key={product.id}
              >
                <div className="water-pumps-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  {product.newArrival && (
                    <span className="water-pumps-badge">
                      New Arrival
                    </span>
                  )}
                </div>

                <div className="water-pumps-product-info">
                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <div className="water-pumps-price">
                    <strong>
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </strong>

                    {product.oldPrice && (
                      <del>
                        ₹
                        {Number(product.oldPrice).toLocaleString("en-IN")}
                      </del>
                    )}
                  </div>

                  <span className="water-pumps-product-link">
                    View Product →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="water-pumps-empty">
            <h3>Products Coming Soon</h3>
            <p>
              We are updating our water pumps and motors collection.
            </p>
          </div>
        )}
      </section>

      {/* WHY CHOOSE US */}
      <section className="water-pumps-why">
        <div className="water-pumps-section-heading">
          <span>WHY CHOOSE US</span>
          <h2>Your Trusted Pump & Motor Store</h2>
        </div>

        <div className="water-pumps-why-grid">
          <div className="water-pumps-why-card">
            <span>✓</span>
            <h3>Quality Products</h3>
            <p>
              Explore products selected for different pumping needs.
            </p>
          </div>

          <div className="water-pumps-why-card">
            <span>₹</span>
            <h3>Competitive Pricing</h3>
            <p>
              Find practical options at competitive prices.
            </p>
          </div>

          <div className="water-pumps-why-card">
            <span>🤝</span>
            <h3>Customer Support</h3>
            <p>
              Get assistance in choosing suitable products.
            </p>
          </div>

          <div className="water-pumps-why-card">
            <span>🚚</span>
            <h3>Easy Shopping</h3>
            <p>
              Browse products and enjoy a convenient shopping experience.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="water-pumps-contact">
        <div>
          <span>NEED HELP?</span>
          <h2>Looking for the Right Water Pump or Motor?</h2>
          <p>
            Contact Ithape Enterprises for help exploring
            water pumps, motors and related products.
          </p>
        </div>

        <Link to="/contact" className="water-pumps-contact-btn">
          Contact Us →
        </Link>
      </section>

    </main>
  );
};

export default WaterPumpsHome;
