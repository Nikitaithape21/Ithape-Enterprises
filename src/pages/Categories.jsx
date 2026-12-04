
import React from "react";
import { Link } from "react-router-dom";
import categories from "../data/categories";
import "../CSS/Categories.css";

const Categories = () => {
  const activeCategories = categories.filter(
    (category) => category.active
  );

  return (
    <main className="categories-page">
      <section className="categories-hero">
        <span>EXPLORE OUR COLLECTION</span>
        <h1>Shop by Category</h1>
        <p>
          Find quality products for your home, business and
          agricultural requirements.
        </p>
      </section>

      <section className="categories-container">
        <div className="categories-heading">
          <div>
            <span className="section-kicker">OUR COLLECTION</span>
            <h2>Explore All Categories</h2>
            <p>Choose a category to discover available products.</p>
          </div>

          <span className="category-count">
            {activeCategories.length} Categories
          </span>
        </div>

        {activeCategories.length > 0 ? (
          <div className="categories-grid">
            {activeCategories.map((category) => (
              <Link
                to={`/categories/${category.id}`}
                className="category-page-card"
                key={category.id}
              >
                <div className="category-page-image">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                  />
                </div>

                <div className="category-page-info">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span>Explore Products →</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="category-empty">
            No categories are available right now.
          </p>
        )}
      </section>
    </main>
  );
};

export default Categories;
