import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  
  if (!product) return null;
  
  return (
    <div className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
      <div className="product-img">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-title">{product.name}</div>
      <div className="product-price">Tsh {product.price.toLocaleString()}</div>
    </div>
  );
}