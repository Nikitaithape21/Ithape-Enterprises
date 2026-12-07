
import React from "react";
import { Link } from "react-router-dom";
import products from "../../data/products";
import "../../CSS/categories/AgricultureHome.css";

const agricultureCategories = [
  {
    title: "Water Pumps & Motors",
    description: "Reliable pumps for farming and water supply.",
    image:
      "https://images.unsplash.com/photo-1548337138-e87d889cc369?w=700",
    link: "/categories/agriculture/products",
  },
  {
    title: "Agricultural Machinery",
    description: "Machines for everyday agricultural work.",
    image:
      "https://images.unsplash.com/photo-1592982537447-6f2a6a0b2f2e?w=700",
    link: "/categories/agriculture/products",
  },
  {
    title: "Farming Equipment",
    description: "Essential tools for better farm productivity.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700",
    link: "/categories/agriculture/products",
  },
  {
    title: "Agriculture Pipes",
    description: "Durable pipes for irrigation and water supply.",
    image:
      "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=700",
    link: "/categories/agriculture/products",
  },
  {
    title: "Irrigation Systems",
    description: "Water management solutions for your farm.",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=700",
    link: "/categories/agriculture/products",
  },
  {
    title: "Crop Processing Machines",
    description: "Equipment for cutting, grinding and processing.",
    image:
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=700",
    link: "/categories/agriculture/products",
  },
];

const agricultureSolutions = [
  {
    icon: "💧",
    title: "Water Pumps",
    description:
      "Water pumps and motors for agricultural and domestic water requirements.",
  },
  {
    icon: "🚜",
    title: "Agricultural Machinery",
    description:
      "Useful machines including cutters, chaff cutters and farming equipment.",
  },
  {
    icon: "🔧",
    title: "Pipes & Irrigation",
    description:
      "Agriculture pipes and irrigation products for efficient water distribution.",
  },
  {
    icon: "⚙️",
    title: "Crop Processing",
    description:
      "Grinding, cutting and crop-processing equipment for farm operations.",
  },
];

const AgricultureHome = () => {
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
    featuredProducts.length > 0
      ? featuredProducts
      : agricultureProducts
  ).slice(0, 6);

  return (
    <main className="agriculture-page">
      {/* HERO SECTION */}
      <section className="agriculture-hero">
        <div className="agriculture-hero-overlay">
          <div className="agriculture-hero-content">
            <span className="agriculture-tag">
              ITHAPE ENTERPRISES
            </span>

            <h1>
              Everything Your Farm Needs.
              <span> All in One Place.</span>
            </h1>

            <p>
              Explore quality water pumps, agricultural machinery,
              farming equipment, pipes and irrigation products
              for your everyday farming needs.
            </p>

            <div className="agriculture-hero-buttons">
              <Link
                to="/categories/agriculture/products"
                className="agriculture-primary-btn"
              >
                Explore Products
              </Link>

              <Link
                to="/categories"
                className="agriculture-secondary-btn"
              >
                View All Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="agriculture-section">
        <div className="agriculture-section-heading">
          <span>OUR COLLECTION</span>
          <h2>Agriculture Products</h2>
          <p>
            Complete solutions for farming, irrigation and
            agricultural requirements.
          </p>
        </div>

        <div className="agriculture-category-grid">
          {agricultureCategories.map((category, index) => (
            <Link
              to={category.link}
              className="agriculture-category-card"
              key={index}
            >
              <div className="agriculture-category-image">
                <img src={category.image} alt={category.title} />
              </div>

              <div className="agriculture-category-info">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <span>Explore Products →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SOLUTIONS SECTION */}
      <section className="agriculture-solutions-section">
        <div className="agriculture-section-heading">
          <span>WHAT WE OFFER</span>
          <h2>Complete Farming Solutions</h2>
          <p>
            Products to support different stages of your
            agricultural work.
          </p>
        </div>

        <div className="agriculture-solutions-grid">
          {agricultureSolutions.map((solution, index) => (
            <div className="agriculture-solution-card" key={index}>
              <div className="agriculture-solution-icon">
                {solution.icon}
              </div>

              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="agriculture-section">
        <div className="agriculture-section-heading agriculture-product-heading">
          <div>
            <span>SHOP OUR PRODUCTS</span>
            <h2>Agriculture & Water Pump Products</h2>
            <p>
              Explore available products from our agriculture
              and water pump collections.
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

                  <span className="agriculture-product-link">
                    View Details →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="agriculture-empty-products">
            <h3>Products Coming Soon</h3>
            <p>
              Agriculture and water pump products will be
              available here soon.
            </p>
          </div>
        )}
      </section>

      {/* WHY CHOOSE US */}
      <section className="agriculture-why-section">
        <div className="agriculture-section-heading">
          <span>WHY CHOOSE US</span>
          <h2>Your Trusted Farming Product Store</h2>
        </div>

        <div className="agriculture-why-grid">
          <div className="agriculture-why-card">
            <span>✓</span>
            <h3>Quality Products</h3>
            <p>
              Carefully selected products for everyday agricultural
              requirements.
            </p>
          </div>

          <div className="agriculture-why-card">
            <span>₹</span>
            <h3>Competitive Pricing</h3>
            <p>
              Practical product options at competitive prices.
            </p>
          </div>

          <div className="agriculture-why-card">
            <span>🤝</span>
            <h3>Customer Support</h3>
            <p>
              Assistance in finding suitable products for your needs.
            </p>
          </div>

          <div className="agriculture-why-card">
            <span>🚚</span>
            <h3>Easy Shopping</h3>
            <p>
              Convenient product browsing and ordering experience.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="agriculture-contact-section">
        <div>
          <span>NEED HELP?</span>
          <h2>Looking for the Right Farming Products?</h2>
          <p>
            Contact Ithape Enterprises for water pumps,
            agricultural machinery, pipes and irrigation products.
          </p>
        </div>

        <Link to="/contact" className="agriculture-contact-btn">
          Contact Us →
        </Link>
      </section>
    </main>
  );
};

export default AgricultureHome;
