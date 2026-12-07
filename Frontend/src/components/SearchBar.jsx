
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../CSS/SearchBar.css";

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchTerm.trim();

    if (!query) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="search"
        placeholder="Search products, brands and categories..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        aria-label="Search products"
      />

      <button type="submit" aria-label="Search">
        <span>⌕</span>
        Search
      </button>
    </form>
  );
};

export default SearchBar;
