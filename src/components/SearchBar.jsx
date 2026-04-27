import React from 'react';

const SearchBar = React.memo(({ searchText, onSearchChange }) => {
  console.log('SearchBar rendered');
  
  return (
    <div className="search-bar">
      <label htmlFor="search-input">Search:</label>
      <input
        id="search-input"
        type="text"
        placeholder="Search products..."
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;