import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function BottomNav() {
  const { totalItems } = useCart();
  return (
    <nav className="bottom-nav">
      <Link to="/" className="bottom-link">
        <div>🏠</div>
        <span>Nyumbani</span>
      </Link>

      <Link to="/products" className="bottom-link">
        <div>🏷️</div>
        <span>Bidhaa</span>
      </Link>

      <Link to="/cart" className="bottom-link">
        <div className="cart-emoji">🛒{totalItems > 0 && <span className="bottom-badge">{totalItems}</span>}</div>
        <span>Kikapu</span>
      </Link>

      <Link to="/account" className="bottom-link">
        <div>👤</div>
        <span>Akaunti</span>
      </Link>
    </nav>
  );
}