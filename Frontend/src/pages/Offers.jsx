
import React from "react";
import { Link } from "react-router-dom";
import offers from "../data/offers";
import "../CSS/Offers.css";

function Offers() {
  const activeOffers = offers.filter(
    (offer) => offer.active !== false
  );

  return (
    <div className="offers-page">
      <section className="offers-banner">
        <span>ITHAPE ENTERPRISES</span>
        <h1>Special Offers</h1>
        <p>Discover exciting deals and save more on your purchases.</p>
      </section>

      <div className="offers-container">
        <div className="offers-heading">
          <div>
            <h2>Exclusive Deals for You</h2>
            <p>Explore our latest offers and promotions.</p>
          </div>
          <span>{activeOffers.length} Offers</span>
        </div>

        {activeOffers.length > 0 ? (
          <div className="offers-grid">
            {activeOffers.map((offer) => (
              <div className="offer-card" key={offer.id}>
                <div className="offer-image">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    loading="lazy"
                  />
                  {offer.discount && (
                    <span className="offer-discount">
                      {offer.discount}
                    </span>
                  )}
                </div>

                <div className="offer-content">
                  <span className="offer-tag">
                    SPECIAL OFFER
                  </span>

                  <h3>{offer.title}</h3>
                  <p>{offer.description}</p>

                  {offer.validUntil && (
                    <div className="offer-validity">
                      Valid until: {offer.validUntil}
                    </div>
                  )}

                  <Link
                    to={offer.categoryId
                      ? `/categories/${offer.categoryId}`
                      : "/products"}
                    className="offer-shop-button"
                  >
                    Shop Now →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="offers-empty">
            <h3>No active offers right now</h3>
            <p>Please visit again to explore upcoming deals.</p>
            <Link to="/products">Explore Products</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Offers;
