import { useState, useEffect } from 'react';
import SearchBar from './SearchBar';

const slides = [
  { 
    url: 'images/delivery1.png', 
    text: 'Tunafanya delivery Dar & Mikoani',
    subtext: 'Salama • Haraka • Uhakika'
  },
  { 
    url: 'images/delivery2.png', 
    text: 'Mizigo inafikishwa mlangoni pako',
    subtext: 'Boda / Pick-up / Car Delivery'
  },
  { 
    url: 'images/delivery3.png', 
    text: 'Usafirishaji wa bidhaa za nyumbani',
    subtext: 'Tunakuletea ubora'
  },
];

export default function Carousel({ value, onSearchChange }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel">
      <div className="carousel-inner" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((slide, idx) => (
          <div key={idx} className="carousel-slide" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${slide.url})` }}>
            <div className="carousel-copy">
              <h1>{slide.text}</h1>
              <p>{slide.subtext}</p>
              <div className="delivery-badge">
                <span>🚚</span> Free Delivery Dar es Salaam on orders  Tsh 50,000
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="carousel-search-area">
        <SearchBar value={value} onChange={onSearchChange} />
      </div>
      
      <div className="carousel-dots">
        {slides.map((_, idx) => (
          <span key={idx} className={`dot ${idx === current ? 'active' : ''}`} onClick={() => setCurrent(idx)}></span>
        ))}
      </div>
    </div>
  );
}