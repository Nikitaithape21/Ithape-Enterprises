
import React from "react";
import { Link } from "react-router-dom";
import products from "../../data/products";
import "../../CSS/categories/AgricultureHome.css";

const agricultureCategories = [
  {
    title: "Water Pumps & Motors",
    description: "Reliable water pumps for farming and irrigation.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700",
  },
  {
    title: "Agricultural Machinery",
    description: "Useful machines for everyday farming activities.",
    image:
      "https://images.unsplash.com/photo-1592982537447-6f2a6a0b2f2e?w=700",
  },
  {
    title: "Farming Equipment",
    description: "Essential tools and equipment for farmers.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700",
  },
  {
    title: "Agriculture Pipes",
    description: "Pipes and fittings for agricultural applications.",
    image:
      "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=700",
  },
  {
    title: "Irrigation Systems",
    description: "Products for efficient water distribution.",
    image:
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=700",
  },
  {
    title: "Crop Processing Machines",
    description: "Equipment for processing agricultural produce.",
    image:
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=700",
  },
];

const agricultureSolutions = [
  {
    title: "Water Pumps",
    description: "Water pumping solutions for farms and fields.",
    icon: "💧",
  },
  {
    title: "Agricultural Machinery",
    description: "Machines for cutting, grinding and farm work.",
    icon: "🚜",
  },
  {
    title: "Pipes & Irrigation",
    description: "Pipes and irrigation products for water supply.",
    icon: "🚿",
  },
  {
    title: "Crop Processing",
    description: "Equipment for agricultural processing activities.",
    icon: "🌾",
  },
];

function AgricultureHome() {
  // Include both agriculture and water pump products
  const agricultureProducts = Array.isArray(products)
    ? products.filter((product) => {
        const category = String(
          product.categoryId || product.category || ""
        ).toLowerCase();

        return ["agriculture", "water-pumps"].includes(category);
      })
    : [];

  const featuredProducts = agricultureProducts.filter(
    (product) => product.featured
  );

  const displayedProducts = (
    featuredProducts.length ? featuredProducts : agricultureProducts
  ).slice(0, 6);

  return (
    <main className="agriculture-page">

      {/* HERO SECTION */}
      <section className="agriculture-hero">
        <img
          className="agriculture-hero-background"
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1800"
          alt="Agricultural farmland"
        />

        <div className="agriculture-hero-overlay"></div>

        <div className="agriculture-hero-content">
          <span className="agriculture-hero-tag">
            ITHAPE ENTERPRISES · AGRICULTURE
          </span>

          <h1>
            Everything Your Farm Needs.
            <br />
            All in One Place.
          </h1>

          <p>
            Explore agricultural machinery, water pumps, irrigation
            products, farming equipment and essential solutions
            for your agricultural needs.
          </p>

          <div className="agriculture-hero-buttons">
            <Link
              to="/categories/agriculture/products"
              className="agriculture-hero-primary"
            >
              Explore Products
            </Link>

            <Link
              to="/contact"
              className="agriculture-hero-secondary"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* AGRICULTURE CATEGORIES */}
      <section className="agriculture-categories-section">
        <div className="agriculture-section-heading">
          <span>OUR COLLECTION</span>
          <h2>Explore Agriculture Products</h2>
          <p>
            Everything from water pumps and pipes to agricultural
            machinery and farming essentials.
          </p>
        </div>

        <div className="agriculture-category-grid">
          {agricultureCategories.map((category) => (
            <Link
              to="/categories/agriculture/products"
              className="agriculture-category-card"
              key={category.title}
            >
              <div className="agriculture-category-image">
                <img src={category.image} alt={category.title} />
              </div>

              <div className="agriculture-category-info">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <span>Explore Collection →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AGRICULTURE SOLUTIONS */}
      <section className="agriculture-solutions-section">
        <div className="agriculture-section-heading">
          <span>WHAT WE OFFER</span>
          <h2>Solutions for Every Farm</h2>
          <p>
            Dependable products for farming, irrigation and
            agricultural activities.
          </p>
        </div>

        <div className="agriculture-solutions-grid">
          {agricultureSolutions.map((solution) => (
            <div
              className="agriculture-solution-card"
              key={solution.title}
            >
              <div className="agriculture-solution-icon">
                {solution.icon}
              </div>

              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="agriculture-products-section">
        <div className="agriculture-products-heading">
          <div>
            <span>OUR PRODUCTS</span>
            <h2>Agriculture & Water Pump Products</h2>
            <p>
              Explore farming equipment, water pumps and other
              agricultural essentials.
            </p>
          </div>

          <Link
            to="/categories/agriculture/products"
            className="agriculture-view-all"
          >
            View All Products →
          </Link>
        </div>

        {displayedProducts.length > 0 ? (
          <div className="agriculture-product-grid">
            {displayedProducts.map((product) => (
              <Link
                to={`/products/${product.id}`}
                className="agriculture-product-card"
                key={product.id}
              >
                <div className="agriculture-product-image">
                  <img src={product.image} alt={product.name} />

                  {product.newArrival && (
                    <span className="agriculture-product-badge">
                      New Arrival
                    </span>
                  )}
                </div>

                <div className="agriculture-product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="agriculture-product-price">
                    <strong>₹{product.price}</strong>

                    {product.oldPrice && (
                      <del>₹{product.oldPrice}</del>
                    )}
                  </div>

                  <span className="agriculture-product-link">
                    View Product →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="agriculture-empty-products">
            <h3>Products Coming Soon</h3>
            <p>
              We are updating our agriculture collection.
              Please check again soon.
            </p>
          </div>
        )}
      </section>

      {/* WHY CHOOSE US */}
      <section className="agriculture-benefits-section">
        <div className="agriculture-section-heading">
          <span>WHY CHOOSE US</span>
          <h2>Your Trusted Agricultural Partner</h2>
        </div>

        <div className="agriculture-benefits-grid">
          <div className="agriculture-benefit-card">
            <span>✓</span>
            <h3>Quality Products</h3>
            <p>Products for everyday farming requirements.</p>
          </div>

          <div className="agriculture-benefit-card">
            <span>₹</span>
            <h3>Value for Money</h3>
            <p>Practical agricultural solutions at competitive prices.</p>
          </div>

          <div className="agriculture-benefit-card">
            <span>🤝</span>
            <h3>Customer Support</h3>
            <p>Assistance in finding suitable farming products.</p>
          </div>

          <div className="agriculture-benefit-card">
            <span>📍</span>
            <h3>Local Convenience</h3>
            <p>Connect with Ithape Enterprises for your requirements.</p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="agriculture-contact-section">
        <div>
          <span>ITHAPE ENTERPRISES</span>

          <h2>Looking for Water Pumps or Farming Equipment?</h2>

          <p>
            Contact us for enquiries about agricultural machinery,
            water pumps, pipes, irrigation products and farming essentials.
          </p>
        </div>

        <Link
          to="/contact"
          className="agriculture-contact-button"
        >
          Get in Touch →
        </Link>
      </section>

    </main>
  );
}

export default AgricultureHome;
