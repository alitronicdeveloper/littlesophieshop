import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo-link">
        <img 
          src="/little-sophie-logo.png" 
          alt="LITTLE SOPHIE SHOP" 
          className="logo-img"
        />
        <div className="logo-text-group">
          <span className="logo-text">LITTLE SOPHIE SHOP</span>
          <span className="logo-tagline">BEST HOME ITEMS</span>
        </div>
      </Link>
    </nav>
  );
}