import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="page-container not-found">
      <span className="not-found-number">404</span>
      <span className="eyebrow">THIS PAGE WENT SHOPPING</span>
      <h1>We can't find that page.</h1>
      <p>It may have moved, or the link may be a little off.</p>
      <Link to="/" className="primary-button">Back to the shop <span>↗</span></Link>
    </div>
  );
}

export default NotFound;
