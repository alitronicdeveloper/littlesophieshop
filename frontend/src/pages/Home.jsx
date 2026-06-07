import { useState } from 'react';
import Carousel from '../components/Carousel';
import CategoryScroll from '../components/CategoryScroll';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Home() {
  const [search, setSearch] = useState('');
  const bestSellers = products.slice(0, 8);
  const allFiltered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <Carousel value={search} onSearchChange={setSearch} />
      <CategoryScroll />
      
      <div className="delivery-partners">
        <h3>🚚 Tunafanya delivery Dar & Mikoani</h3>
        <div className="partner-logos">
          <div className="partner">
            <span>🚛</span>
            <p>Car Delivery</p>
          </div>
          <div className="partner">
            <span>🛵</span>
            <p>Boda Boda</p>
          </div>
          <div className="partner">
            <span>🏪</span>
            <p>Pick-up</p>
          </div>
          <div className="partner">
            <span>🚌</span>
            <p>Upcountry</p>
          </div>
        </div>
      </div>
      
      <h2 style={{ margin: '24px 0 12px', fontSize: '1.4rem' }}>🔥 Best Sellers</h2>
      <div className="product-grid">
        {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
      </div>

      <h2 style={{ margin: '24px 0 12px', fontSize: '1.4rem' }}>📦 All Products</h2>
      <div className="product-grid">
        {allFiltered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}