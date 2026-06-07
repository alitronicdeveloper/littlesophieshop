import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import VideoSection from '../components/VideoSection';

export default function Products() {
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const categories = [...new Set(products.map(p => p.category))];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [location.search]);

  const filtered = products.filter(p => {
    const matchesText = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    return matchesText && matchesCategory;
  });

  return (
    <div className="container">
      <SearchBar value={search} onChange={setSearch} />
      <VideoSection />
      
      <div className="category-filters">
        <button 
          className={`filter-pill ${selectedCategory === '' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('')}
        >
          Zote
        </button>
        {categories.map(category => (
          <button
            key={category}
            className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
      
      {filtered.length === 0 && (
        <div className="no-results">
          <p>Hakuna bidhaa inayolingana na tafuta yako</p>
        </div>
      )}
    </div>
  );
}