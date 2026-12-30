import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand" aria-label="ShopEase home">
          <span className="brand-mark"><ShoppingBag size={20} /></span>
          <span>shop<span className="brand-accent">ease</span></span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Discover
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Shopping bag
          </NavLink>
        </nav>
        <Link to="/cart" className="cart-nav" aria-label={`Shopping cart with ${itemCount} items`}>
          <ShoppingCart size={19} />
          <span className="cart-nav-text">Cart</span>
          <span className="cart-count">{itemCount}</span>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
