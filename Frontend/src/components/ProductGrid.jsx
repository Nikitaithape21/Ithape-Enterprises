
import React from "react";
import ProductCard from "./ProductCard";

const ProductGrid = ({
  products = [],
  onViewProduct,
  onAddToCart
}) => {

  return (
    <section className="product-grid-section">

      <div className="product-grid">

        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id ?? product._id}
              product={product}
              onViewProduct={onViewProduct}
              onAddToCart={onAddToCart}
            />
          ))
        ) : (
          <div className="no-products">
            <h3>No Products Found</h3>
            <p>
              Try changing your search or category filters.
            </p>
          </div>
        )}

      </div>

    </section>
  );
};

export default ProductGrid;
