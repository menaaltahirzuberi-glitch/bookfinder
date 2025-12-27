import React, { useState } from 'react';

function SearchBar({ onSearch, onClear, initialValue = '' }) {
  const [searchInput, setSearchInput] = useState(initialValue);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    
    // Real-time search
    if (value.trim() === '') {
      onClear();
    } else {
      onSearch(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput);
    }
  };

  const handleClear = () => {
    setSearchInput('');
    onClear();
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-container">
        <div className="search-input-wrapper">
          <i className="fas fa-search search-icon"></i>
          <input
            type="text"
            className="search-input"
            placeholder="Search by title, author, or genre..."
            value={searchInput}
            onChange={handleInputChange}
            aria-label="Search for books"
          />
        </div>
        <button type="submit" className="search-button">
          <i className="fas fa-search"></i>
          Search
        </button>
        {searchInput && (
          <button 
            type="button" 
            className="clear-button"
            onClick={handleClear}
            aria-label="Clear search"
          >
            <i className="fas fa-times"></i>
          </button>
        )}
      </div>
    </form>
  );
}

export default SearchBar;