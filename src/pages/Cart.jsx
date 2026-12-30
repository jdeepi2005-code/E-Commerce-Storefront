import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems, updateQuantity, removeFromCart, grandTotal, itemCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="page-container cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon"><ShoppingBag size={34} /></div>
          <span className="eyebrow">YOUR SHOPPING BAG</span>
          <h1>It's a little quiet in here.</h1>
          <p>Your next favourite find is waiting to be discovered.</p>
          <Link to="/" className="primary-button">Continue shopping <span>↗</span></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container cart-page">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Continue shopping</Link>
      <div className="cart-heading">
        <div><span className="eyebrow">ALMOST YOURS</span><h1>Your shopping bag</h1></div>
        <span className="cart-items-label">{itemCount} items</span>
      </div>
      <div className="cart-layout">
        <section className="cart-list">
          {cartItems.map((item) => (
            <article className="cart-item" key={item.id}>
              <Link to={`/product/${item.id}`} className="cart-item-image"><img src={item.image} alt={item.title} /></Link>
              <div className="cart-item-info">
                <span className="cart-item-category">{item.category}</span>
                <Link to={`/product/${item.id}`} className="cart-item-title">{item.title}</Link>
                <strong>${item.price.toFixed(2)}</strong>
                <div className="quantity-row">
                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity"><Minus size={14} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity"><Plus size={14} /></button>
                  </div>
                  <button className="remove-button" onClick={() => removeFromCart(item.id)}><Trash2 size={14} /> Remove</button>
                </div>
              </div>
              <strong className="cart-line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </section>
        <aside className="order-summary">
          <span className="eyebrow">THE TOTAL</span>
          <h2>Order summary</h2>
          <div className="summary-row"><span>Subtotal ({itemCount} items)</span><strong>${grandTotal.toFixed(2)}</strong></div>
          <div className="summary-row"><span>Delivery</span><strong className="free-label">Free</strong></div>
          <div className="summary-divider" />
          <div className="summary-row summary-total"><span>Total</span><strong>${grandTotal.toFixed(2)}</strong></div>
          <button className="primary-button checkout-button" onClick={() => window.alert("This demo storefront does not process real payments.")}>Continue to checkout <span>↗</span></button>
          <p className="checkout-note">Checkout is a demo feature. No payment will be collected.</p>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
