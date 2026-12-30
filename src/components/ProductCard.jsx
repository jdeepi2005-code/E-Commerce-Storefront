import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrap">
        <span className="product-category">{product.category}</span>
        <img src={product.image} alt={product.title} className="product-image" loading="lazy" />
      </Link>
      <div className="product-info">
        <Link to={`/product/${product.id}`} className="product-title">
          {product.title}
        </Link>
        <div className="product-meta">
          <span className="rating"><Star size={14} fill="currentColor" /> {product.rating?.rate ?? "N/A"}</span>
          <span className="review-count">({product.rating?.count ?? 0} reviews)</span>
        </div>
        <div className="product-card-bottom">
          <strong className="product-price">${product.price.toFixed(2)}</strong>
          <button className="icon-button add-button" onClick={() => addToCart(product)} aria-label={`Add ${product.title} to cart`}>
            <ShoppingCart size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
