import React from 'react';

const SearchBar = ({ onSearchChange }) => {
  return (
    <div className="search-bar-container">
      <h3>Search Bar:</h3>
      <input
        type="text"
        placeholder="Search users..."
        onChange={(e) => onSearchChange(e.target.value)}
        style={{ padding: '8px', width: '300px', marginBottom: '20px' }}
      />
    </div>
  );
};

export default SearchBar;