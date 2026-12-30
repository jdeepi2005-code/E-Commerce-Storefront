import React from "react";
import ProductCard from "./ProductCard";

function ProductGrid({ products }) {
  if (products.length === 0) {
    return (
      <div className="empty-results">
        <span className="empty-icon">⌕</span>
        <h3>No products found</h3>
        <p>Try another search or choose a different category.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}

export default ProductGrid;
