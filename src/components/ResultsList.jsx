import React from 'react';

const ResultsList = React.memo(({ products, loading, error }) => {
  console.log('ResultsList rendered');
  
  if (loading) {
    return (
      <div className="results-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="results-container">
        <div className="no-results">No products found</div>
      </div>
    );
  }

  return (
    <div className="results-container">
      <div className="results-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img 
              src={product.image} 
              alt={product.title}
              className="product-image"
            />
            <div className="product-info">
              <h3 className="product-title">{product.title}</h3>
              <p className="product-category">{product.category}</p>
              <p className="product-price">${product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

ResultsList.displayName = 'ResultsList';

export default ResultsList;