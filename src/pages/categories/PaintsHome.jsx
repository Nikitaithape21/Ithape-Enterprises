
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import products from "../../data/products";
import "../../CSS/categories/PaintsHome.css";

const colourPalettes = [
  {
    name: "Warm & Elegant",
    colours: ["#E8DCC8", "#A47754", "#F5EFE5"],
    description: "A welcoming combination for living rooms and bedrooms.",
  },
  {
    name: "Fresh & Natural",
    colours: ["#A8B99A", "#F3F0E6", "#75866A"],
    description: "A calm, nature-inspired combination.",
  },
  {
    name: "Modern & Premium",
    colours: ["#142B46", "#D9DDE2", "#F4E6CF"],
    description: "A sophisticated combination for modern interiors.",
  },
  {
    name: "Soft & Bright",
    colours: ["#EBC5B8", "#F6E9DD", "#D9C6B4"],
    description: "Soft shades for a light and comfortable space.",
  },
];

const roomIdeas = [
  {
    title: "Living Room",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    description: "Warm and welcoming wall colours for your living space.",
  },
  {
    title: "Bedroom",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
    description: "Soft shades for a peaceful and relaxing bedroom.",
  },
  {
    title: "Kitchen",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
    description: "Fresh colour ideas for a beautiful kitchen.",
  },
  {
    title: "Exterior",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    description: "Attractive exterior colour inspiration for your home.",
  },
];

const paintCategories = [
  {
    title: "Interior Paints",
    description: "Beautiful finishes for your indoor walls.",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=700",
  },
  {
    title: "Exterior Paints",
    description: "Paint solutions for your exterior walls.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700",
  },
  {
    title: "Brushes & Rollers",
    description: "Tools for smooth and easy painting.",
    image: "https://images.unsplash.com/photo-1513467655676-561b7d489a88?w=700",
  },
  {
    title: "Primers & Putty",
    description: "Prepare your walls before painting.",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=700",
  },
];

const PaintsHome = () => {
  const [selectedPalette, setSelectedPalette] = useState(0);
  const [wallLength, setWallLength] = useState("12");
  const [wallHeight, setWallHeight] = useState("10");
  const [coats, setCoats] = useState("2");

  const paintProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          product.categoryId === "paints" ||
          product.category === "paints"
      ),
    []
  );

  const featuredProducts = paintProducts
    .filter((product) => product.featured)
    .slice(0, 4);

  const currentPalette = colourPalettes[selectedPalette];

  // Approximate paint calculation
  // Assumption: 100 sq. ft. per litre per coat
  const wallArea =
    Math.max(0, Number(wallLength) || 0) *
    Math.max(0, Number(wallHeight) || 0);

  const estimatedLitres =
    (wallArea * Math.max(1, Number(coats) || 1)) / 100;

  const recommendedLitres =
    estimatedLitres > 0
      ? Math.ceil(estimatedLitres * 1.1)
      : 0;

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  return (
    <main className="paints-page">

      {/* HERO BANNER */}
      <section className="paints-hero">
        <div className="paints-hero-content">

          <span className="paints-kicker">
            ITHAPE ENTERPRISES · PAINTS & COLOURS
          </span>

          <h1>
            Give Your Home
            <br />
            A Beautiful New Look
          </h1>

          <p>
            Discover beautiful colours, quality paints and
            creative ideas to transform your home.
          </p>

          <div className="paints-hero-actions">

            <Link
              to="/categories/paints/products"
              className="paints-primary-button"
            >
              Explore Paints →
            </Link>

            <a
              href="#colour-finder"
              className="paints-outline-button"
            >
              Find Your Colour
            </a>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="paints-intro">

        <span className="paints-section-kicker">
          COLOURS THAT INSPIRE
        </span>

        <h2>Everything You Need to Paint Your Home</h2>

        <p>
          Explore paints, painting accessories, interior inspiration
          and helpful tools to make choosing your next wall colour easier.
        </p>

      </section>

      {/* PAINT CATEGORIES */}
      <section className="paints-section">

        <div className="paints-heading">
          <div>
            <span className="paints-section-kicker">
              SHOP COLLECTION
            </span>

            <h2>Explore Paint Categories</h2>

            <p>
              Find the right products for your painting project.
            </p>
          </div>
        </div>

        <div className="paints-category-grid">

          {paintCategories.map((item) => (
            <article
              className="paints-category-card"
              key={item.title}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="paints-category-info">
                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link to="/categories/paints/products">
                  Explore Products →
                </Link>
              </div>
            </article>
          ))}

        </div>
      </section>

      {/* COLOUR FINDER */}
      <section
        className="paints-colour-section"
        id="colour-finder"
      >

        <div className="paints-colour-copy">

          <span className="paints-section-kicker">
            YOUR COLOUR STUDIO
          </span>

          <h2>Find Your Perfect Colour Combination</h2>

          <p>
            Explore coordinated wall colour palettes and discover
            combinations for your home.
          </p>

          <label htmlFor="palette-select">
            Choose a colour theme
          </label>

          <select
            id="palette-select"
            value={selectedPalette}
            onChange={(event) =>
              setSelectedPalette(Number(event.target.value))
            }
          >
            {colourPalettes.map((palette, index) => (
              <option value={index} key={palette.name}>
                {palette.name}
              </option>
            ))}
          </select>

          <h3>{currentPalette.name}</h3>

          <p>{currentPalette.description}</p>

          <div className="paints-palette-swatches">

            {currentPalette.colours.map((colour, index) => (
              <div className="paints-swatch" key={colour}>

                <span
                  style={{ backgroundColor: colour }}
                />

                <small>
                  {["Main", "Accent", "Highlight"][index]}
                </small>

                <code>{colour}</code>

              </div>
            ))}

          </div>
        </div>

        {/* LIVE COLOUR PREVIEW */}
        <div className="paints-colour-preview">

          <div
            className="paints-preview-wall"
            style={{
              backgroundColor: currentPalette.colours[0],
            }}
          >

            <div
              className="paints-preview-accent"
              style={{
                backgroundColor: currentPalette.colours[1],
              }}
            />

            <div
              className="paints-preview-furniture"
              style={{
                backgroundColor: currentPalette.colours[2],
              }}
            />

          </div>

          <p>Illustrative colour preview</p>

        </div>

      </section>

      {/* ROOM INSPIRATION */}
      <section className="paints-section">

        <div className="paints-heading">
          <div>
            <span className="paints-section-kicker">
              DESIGN INSPIRATION
            </span>

            <h2>Explore Colours by Room</h2>

            <p>
              Get inspired by different spaces and wall finishes.
            </p>
          </div>
        </div>

        <div className="paints-room-grid">

          {roomIdeas.map((room) => (
            <article
              className="paints-room-card"
              key={room.title}
            >

              <img
                src={room.image}
                alt={room.title}
                loading="lazy"
              />

              <div>
                <h3>{room.title}</h3>
                <p>{room.description}</p>
              </div>

            </article>
          ))}

        </div>

      </section>

      {/* PAINT QUANTITY CALCULATOR */}
      <section className="paints-calculator-section">

        <div className="paints-calculator-copy">

          <span className="paints-section-kicker">
            PLAN YOUR PROJECT
          </span>

          <h2>Paint Quantity Calculator</h2>

          <p>
            Enter your wall dimensions to estimate the paint
            quantity required for your project.
          </p>

          <div className="paints-calculator-form">

            <div>
              <label htmlFor="wall-length">
                Wall length (feet)
              </label>

              <input
                id="wall-length"
                type="number"
                min="0"
                value={wallLength}
                onChange={(event) =>
                  setWallLength(event.target.value)
                }
              />
            </div>

            <div>
              <label htmlFor="wall-height">
                Wall height (feet)
              </label>

              <input
                id="wall-height"
                type="number"
                min="0"
                value={wallHeight}
                onChange={(event) =>
                  setWallHeight(event.target.value)
                }
              />
            </div>

            <div>
              <label htmlFor="paint-coats">
                Number of coats
              </label>

              <select
                id="paint-coats"
                value={coats}
                onChange={(event) =>
                  setCoats(event.target.value)
                }
              >
                <option value="1">1 coat</option>
                <option value="2">2 coats</option>
                <option value="3">3 coats</option>
              </select>
            </div>

          </div>
        </div>

        <div className="paints-calculator-result">

          <span>Estimated paint required</span>

          <strong>{recommendedLitres} Litres</strong>

          <p>
            Includes approximately 10% extra for wastage.
          </p>

          <small>
            Based on an assumed coverage of 100 sq. ft. per litre
            per coat. Actual coverage varies by paint and surface.
          </small>

        </div>

      </section>

      {/* FEATURED PRODUCTS */}
      <section className="paints-section">

        <div className="paints-heading">

          <div>
            <span className="paints-section-kicker">
              OUR COLLECTION
            </span>

            <h2>Popular Paint Products</h2>

            <p>
              Explore available products from Ithape Enterprises.
            </p>
          </div>

          <Link
            to="/categories/paints/products"
            className="paints-view-all"
          >
            View All Products →
          </Link>

        </div>

        {featuredProducts.length > 0 ? (

          <div className="paints-product-grid">

            {featuredProducts.map((product) => (
              <article
                className="paints-product-card"
                key={product.id}
              >

                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </Link>

                <div className="paints-product-info">

                  <h3>{product.name}</h3>

                  <strong>
                    ₹{formatPrice(product.price)}
                  </strong>

                  <Link to={`/products/${product.id}`}>
                    View Product →
                  </Link>

                </div>

              </article>
            ))}

          </div>

        ) : (

          <div className="paints-empty">
            <h3>Paint products coming soon</h3>

            <p>
              We are updating our paint collection.
            </p>

            <Link to="/categories/paints/products">
              Browse Paints
            </Link>
          </div>

        )}

      </section>

      {/* PAINTING TIPS */}
      <section className="paints-tips-section">

        <span className="paints-section-kicker">
          HELPFUL INFORMATION
        </span>

        <h2>Before You Start Painting</h2>

        <div className="paints-tips-grid">

          <article>
            <span>01</span>
            <h3>Prepare the Surface</h3>
            <p>
              Clean the wall and repair cracks before painting.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Choose a Primer</h3>
            <p>
              Use a suitable primer according to the wall surface.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Select the Right Tools</h3>
            <p>
              Choose suitable brushes and rollers for your project.
            </p>
          </article>

          <article>
            <span>04</span>
            <h3>Allow Proper Drying</h3>
            <p>
              Follow the manufacturer's instructions between coats.
            </p>
          </article>

        </div>

      </section>

      {/* CONTACT BANNER */}
      <section className="paints-contact-banner">

        <div>
          <span>NEED HELP CHOOSING PAINTS?</span>

          <h2>
            Let's Find the Right Colours for Your Home
          </h2>

          <p>
            Contact Ithape Enterprises for assistance with your
            paint and product requirements.
          </p>
        </div>

        <Link to="/contact">
          Contact Us →
        </Link>

      </section>

    </main>
  );
};

export default PaintsHome;
