import React from "react";
import { Search, X } from "lucide-react";

function SearchBar({ value, onChange }) {
  return (
    <label className="search-box">
      <Search size={18} />
      <input
        type="search"
        placeholder="Search products..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search products"
      />
      {value && (
        <button type="button" className="clear-search" onClick={() => onChange("")} aria-label="Clear search">
          <X size={16} />
        </button>
      )}
    </label>
  );
}

export default SearchBar;
