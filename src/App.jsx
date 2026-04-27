import { useState, useEffect, useMemo, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import ResultsList from './components/ResultsList';
import CategoryFilter from './components/CategoryFilter';
import useDebounce from './hooks/useDebounce';
import './App.css';

function App() {
  // useState - Search and filter state
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  
  // useState - Data fetching state
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect - Fetch data on page load
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('https://fakestoreapi.com/products');
        
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // useDebounce - Debounce search input (500ms delay)
  const debouncedSearchText = useDebounce(searchText, 500);

  // useMemo - Extract unique categories from products
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map(product => product.category))];
    return uniqueCategories.sort();
  }, [products]);

  // useMemo - Filter products based on search and category
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search text (case-insensitive)
    if (debouncedSearchText) {
      const searchLower = debouncedSearchText.toLowerCase();
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
  }, [products, selectedCategory, debouncedSearchText]);

  // useCallback - Reusable search change handler
  const handleSearchChange = useCallback((value) => {
    setSearchText(value);
  }, []);

  // useCallback - Reusable category change handler
  const handleCategoryChange = useCallback((value) => {
    setSelectedCategory(value);
  }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>🛒 Smart Search Dashboard</h1>
        <p>Search and filter products from FakeStore API</p>
      </header>

      <div className="controls">
        <SearchBar 
          searchText={searchText}
          onSearchChange={handleSearchChange}
        />
        <CategoryFilter
          selectedCategory={selectedCategory}
          categories={categories}
          onCategoryChange={handleCategoryChange}
        />
      </div>

      <div className="results-info">
        <p>Showing {filteredProducts.length} of {products.length} products</p>
      </div>

      <ResultsList
        products={filteredProducts}
        loading={loading}
        error={error}
      />
    </div>
  );
}

export default App;