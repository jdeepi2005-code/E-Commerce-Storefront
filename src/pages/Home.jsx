
import React, { useState } from "react";
import { useEffect, useMemo } from "react";
import { getCategories, getProducts } from "../services/productApi";
import ProductGrid from "../components/ProductGrid";
import SearchBar from "../components/SearchBar";
import Loading from "../components/Loading";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStore() {
      try {
        setLoading(true);
        setError("");
        const [productData, categoryData] = await Promise.all([
          getProducts(),
          getCategories()
        ]);
        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }
    loadStore();
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "all" || product.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sort === "low-high") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high-low") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <div className="page-container">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">THE EVERYDAY EDIT</span>
          <h1>Good things.<br /><em>Great finds.</em></h1>
          <p>A little bit of everything you love, all in one place. Explore the collection and find your next favourite.</p>
          <a href="#collection" className="primary-button hero-button">Explore collection <span>↗</span></a>
        </div>
        <div className="hero-art" aria-label="Decorative shopping illustration">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-sun" />
          <div className="hero-card hero-card-back">GOOD<br />CHOICES</div>
          <div className="hero-card hero-card-front">
            <span className="hero-card-small">A LITTLE TREAT</span>
            <span className="hero-card-big">for<br /><i>you.</i></span>
            <span className="hero-card-line" />
            <span className="hero-card-bottom">SHOP THE EDIT · 2026</span>
          </div>
          <span className="hero-spark spark-a">✳</span>
          <span className="hero-spark spark-b">✦</span>
        </div>
      </section>

      <section className="collection-section" id="collection">
        <div className="section-heading">
          <div>
            <span className="eyebrow">MADE FOR YOUR WISHLIST</span>
            <h2>Explore the collection</h2>
            <p className="section-subtitle">A curated mix of everyday essentials and little joys.</p>
          </div>
          {!loading && !error && <span className="results-count">{visibleProducts.length} products</span>}
        </div>

        <div className="toolbar">
          <SearchBar value={search} onChange={setSearch} />
          <div className="filter-controls">
            <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
              <option value="all">All categories</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
              <option value="featured">Sort: Featured</option>
              <option value="low-high">Price: Low to high</option>
              <option value="high-low">Price: High to low</option>
            </select>
          </div>
        </div>

        {loading && <Loading />}
        {!loading && error && (
          <div className="error-state">
            <h3>Oops! The shop is taking a break.</h3>
            <p>{error}</p>
            <button className="primary-button" onClick={() => window.location.reload()}>Try again</button>
          </div>
        )}
        {!loading && !error && <ProductGrid products={visibleProducts} />}
      </section>
    </div>
  );
}

export default Home;
