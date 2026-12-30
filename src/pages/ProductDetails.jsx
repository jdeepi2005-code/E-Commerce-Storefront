import React from "react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Star } from "lucide-react";
import { getProduct } from "../services/productApi";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        setError("");
        const data = await getProduct(id);
        if (!data || !data.id) throw new Error("Product not found.");
        setProduct(data);
      } catch (err) {
        setError(err.message || "Unable to load this product.");
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  if (loading) return <div className="page-container"><Loading /></div>;
  if (error) return <div className="page-container"><div className="error-state"><h2>Product unavailable</h2><p>{error}</p><Link to="/" className="primary-button">Back to shop</Link></div></div>;

  return (
    <div className="page-container details-page">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to collection</Link>
      <div className="details-layout">
        <div className="details-image-panel">
          <span className="details-category">{product.category}</span>
          <img src={product.image} alt={product.title} className="details-image" />
        </div>
        <div className="details-copy">
          <span className="eyebrow">THE SHOP EASE EDIT</span>
          <h1>{product.title}</h1>
          <div className="details-rating"><Star size={17} fill="currentColor" /> {product.rating?.rate ?? "N/A"} <span>({product.rating?.count ?? 0} customer reviews)</span></div>
          <p className="details-price">${product.price.toFixed(2)}</p>
          <p className="details-description">{product.description}</p>
          <button className="primary-button details-add" onClick={() => addToCart(product)}>
            <ShoppingCart size={18} /> Add to cart
          </button>
          <p className="details-note">A great find, ready to make its way to you.</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
