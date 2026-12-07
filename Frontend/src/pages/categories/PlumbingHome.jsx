
import React from "react";
import { Link } from "react-router-dom";
import products from "../../data/products";
import "../../CSS/categories/PlumbingHome.css";

const categories = [
  {
    title: "PVC Pipes",
    description: "Durable pipes for water supply and drainage.",
    image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=700",
  },
  {
    title: "CPVC Pipes",
    description: "Reliable piping for hot and cold water.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700",
  },
  {
    title: "Pipe Fittings",
    description: "Elbows, tees, sockets and connectors.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=700",
  },
  {
    title: "Plumbing Accessories",
    description: "Essential accessories for plumbing installations.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700",
  },
  {
    title: "Bathroom Fittings",
    description: "Useful fittings for modern bathrooms.",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=700",
  },
  {
    title: "Water Storage",
    description: "Water storage solutions for home and farm.",
    image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=700",
  },
];

const applications = [
  {
    icon: "🏠",
    title: "Home Plumbing",
    description: "Piping and fittings for household water systems.",
  },
  {
    icon: "🌾",
    title: "Agricultural Supply",
    description: "Water distribution solutions for farming.",
  },
  {
    icon: "🏢",
    title: "Commercial Projects",
    description: "Plumbing essentials for commercial buildings.",
  },
  {
    icon: "🏗️",
    title: "Construction",
    description: "Pipes and fittings for construction projects.",
  },
];

function PlumbingHome() {
  const plumbingProducts = products.filter((product) => {
    const category = String(
      product.categoryId || product.category || ""
    ).toLowerCase();

    return category === "plumbing";
  });

  const featuredProducts = plumbingProducts.filter(
    (product) => product.featured
  );

  const displayedProducts = (
    featuredProducts.length ? featuredProducts : plumbingProducts
  ).slice(0, 6);

  return (
    <main className="plumbing-page">

      {/* HERO SECTION */}
      <section className="plumbing-hero">
        <div className="plumbing-hero-overlay"></div>

        <div className="plumbing-hero-content">
          <span className="plumbing-eyebrow">
            QUALITY PLUMBING SOLUTIONS
          </span>

          <h1>
            Strong Pipes.
            <br />
            Reliable Connections.
          </h1>

          <p>
            Explore quality pipes, fittings and plumbing essentials
            for your home, farm and business.
          </p>

          <div className="plumbing-hero-buttons">
            <a href="#plumbing-categories" className="plumbing-btn primary">
              Explore Categories
            </a>

            <Link to="/contact" className="plumbing-btn secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section
        className="plumbing-section"
        id="plumbing-categories"
      >
        <div className="plumbing-section-heading">
          <span>OUR COLLECTION</span>
          <h2>Plumbing & Pipes Categories</h2>
          <p>
            Everything you need for reliable plumbing installations.
          </p>
        </div>

        <div className="plumbing-category-grid">
          {categories.map((category) => (
            <article className="plumbing-category-card" key={category.title}>
              <div className="plumbing-category-image">
                <img src={category.image} alt={category.title} />
              </div>

              <div className="plumbing-category-info">
                <h3>{category.title}</h3>
                <p>{category.description}</p>

                <Link to="/categories/plumbing/products">
                  Explore Products <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* APPLICATION SECTION */}
      <section className="plumbing-applications-section">
        <div className="plumbing-section">
          <div className="plumbing-section-heading">
            <span>OUR SOLUTIONS</span>
            <h2>Solutions for Every Project</h2>
            <p>
              Plumbing products for everyday and professional requirements.
            </p>
          </div>

          <div className="plumbing-application-grid">
            {applications.map((item) => (
              <article className="plumbing-application-card" key={item.title}>
                <div className="plumbing-application-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="plumbing-section plumbing-products-section">
        <div className="plumbing-products-heading">
          <div className="plumbing-section-heading left">
            <span>SHOP OUR COLLECTION</span>
            <h2>Featured Plumbing Products</h2>
            <p>Explore our available plumbing products.</p>
          </div>

          <Link
            to="/categories/plumbing/products"
            className="plumbing-view-all"
          >
            View All Products →
          </Link>
        </div>

        {displayedProducts.length > 0 ? (
          <div className="plumbing-product-grid">
            {displayedProducts.map((product) => (
              <article className="plumbing-product-card" key={product.id}>
                <Link
                  to={`/products/${product.id}`}
                  className="plumbing-product-image"
                >
                  <img src={product.image} alt={product.name} />
                </Link>

                <div className="plumbing-product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="plumbing-product-price">
                    <strong>
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </strong>

                    {product.oldPrice && (
                      <del>
                        ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                      </del>
                    )}
                  </div>

                  <Link
                    to={`/products/${product.id}`}
                    className="plumbing-product-button"
                  >
                    View Product
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="plumbing-empty-products">
            <div>📦</div>
            <h3>Plumbing Products Coming Soon</h3>
            <p>
              Contact us for plumbing product information and enquiries.
            </p>
            <Link to="/contact" className="plumbing-btn primary">
              Enquire Now
            </Link>
          </div>
        )}
      </section>

      {/* WHY CHOOSE US */}
      <section className="plumbing-why-section">
        <div className="plumbing-section">
          <div className="plumbing-section-heading">
            <span>WHY ITHAPE ENTERPRISES</span>
            <h2>Your Trusted Local Store</h2>
          </div>

          <div className="plumbing-why-grid">
            <article>
              <div>✓</div>
              <h3>Quality Products</h3>
              <p>Products for everyday plumbing requirements.</p>
            </article>

            <article>
              <div>₹</div>
              <h3>Affordable Pricing</h3>
              <p>Practical solutions at competitive prices.</p>
            </article>

            <article>
              <div>♧</div>
              <h3>Helpful Support</h3>
              <p>Assistance in finding suitable products.</p>
            </article>

            <article>
              <div>⌂</div>
              <h3>Local Service</h3>
              <p>Convenient support from your local store.</p>
            </article>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="plumbing-contact-section">
        <div>
          <span>NEED HELP WITH YOUR REQUIREMENTS?</span>
          <h2>Let's Find the Right Plumbing Solution.</h2>
          <p>
            Contact Ithape Enterprises for product information and enquiries.
          </p>
        </div>

        <Link to="/contact" className="plumbing-btn contact-btn">
          Get in Touch →
        </Link>
      </section>

    </main>
  );
}

export default PlumbingHome;
