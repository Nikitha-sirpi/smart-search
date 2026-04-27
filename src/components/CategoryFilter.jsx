import React from 'react';

const CategoryFilter = React.memo(({ selectedCategory, categories, onCategoryChange }) => {
  console.log('CategoryFilter rendered');
  
  return (
    <div className="category-filter">
      <label htmlFor="category-select">Category:</label>
      <select
        id="category-select"
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
});

CategoryFilter.displayName = 'CategoryFilter';

export default CategoryFilter;