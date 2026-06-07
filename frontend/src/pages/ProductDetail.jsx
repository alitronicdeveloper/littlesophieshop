import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [reviewText, setReviewText] = useState('');
  const [reviewName, setReviewName] = useState('');
  const [reviews, setReviews] = useState([
    { name: 'Asha M.', text: 'Bidhaa nzuri sana, imefika haraka!', rating: 5 },
    { name: 'John K.', text: 'Nimeridhika kabisa, nitanunua tena.', rating: 4 },
  ]);

  if (!product) return <div className="container">Bidhaa haipo</div>;

  const sameProductType = products.filter(p => p.category === product.category && p.id !== product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
    navigate('/cart');
  };

  const handleWhatsApp = () => {
    const msg = `Hello, I want to order ${product.name}\nColor: ${selectedColor || 'Default'}\nSize: ${selectedSize || 'One Size'}\nQuantity: ${quantity}\nTotal: Tsh ${product.price * quantity}`;
    window.open(`https://wa.me/255756815302?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (reviewText.trim() && reviewName.trim()) {
      setReviews([{ name: reviewName, text: reviewText, rating: 5 }, ...reviews]);
      setReviewText('');
      setReviewName('');
    }
  };

  return (
    <div className="container">
      <div className="detail-container">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-info">
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <div className="detail-price">Tsh {product.price.toLocaleString()}</div>
          
          {product.colors && product.colors.length > 0 && (
            <div className="option-group">
              <label>Rangi:</label>
              <div className="option-buttons">
                {product.colors.map(c => (
                  <button key={c} className={`option-btn ${selectedColor === c ? 'selected' : ''}`} onClick={() => setSelectedColor(c)}>{c}</button>
                ))}
              </div>
            </div>
          )}
          
          {product.sizes && product.sizes.length > 0 && (
            <div className="option-group">
              <label>Ukubwa:</label>
              <div className="option-buttons">
                {product.sizes.map(s => (
                  <button key={s} className={`option-btn ${selectedSize === s ? 'selected' : ''}`} onClick={() => setSelectedSize(s)}>{s}</button>
                ))}
              </div>
            </div>
          )}
          
          <div className="quantity">
            <button onClick={() => setQuantity(Math.max(1, quantity-1))}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity+1)}>+</button>
          </div>
          
          <div className="detail-buttons">
            <button className="btn-primary" onClick={handleAddToCart}>🛒 Ongeza kwenye Kikapu</button>
            <button className="btn-wa" onClick={handleWhatsApp}>📱 Order WhatsApp</button>
          </div>

          {sameProductType.length > 0 && (
            <div className="variant-preview">
              <h3 style={{ margin: '20px 0 10px', fontSize: '1rem' }}>Rangi Tofauti za Bidhaa Hii</h3>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {sameProductType.map(p => (
                  <div key={p.id} style={{ textAlign: 'center', width: '80px', cursor: 'pointer' }} onClick={() => navigate(`/product/${p.id}`)}>
                    <img src={p.image} alt={p.name} style={{ width: '70px', height: '70px', borderRadius: '12px', objectFit: 'cover' }} />
                    <span style={{ fontSize: '0.7rem', display: 'block', marginTop: '4px' }}>{p.name.split(' ').pop()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Customer Reviews */}
      <div className="reviews-section">
        <h2 style={{ fontSize: '1.3rem', marginBottom: '16px' }}>⭐ Maoni ya Wateja</h2>
        
        <form onSubmit={handleAddReview} style={{ background: 'white', padding: '16px', borderRadius: '16px', marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Jina lako"
            value={reviewName}
            onChange={(e) => setReviewName(e.target.value)}
            style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
            required
          />
          <textarea
            placeholder="Andika maoni yako kuhusu bidhaa..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px', minHeight: '80px' }}
            required
          />
          <button type="submit" style={{ background: '#e91e63', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '40px', marginTop: '10px', cursor: 'pointer' }}>Tuma Maoni</button>
        </form>

        {reviews.map((review, idx) => (
          <div key={idx} style={{ background: 'white', padding: '12px', borderRadius: '12px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <strong>{review.name}</strong>
              <span style={{ color: '#f5a623' }}>{'⭐'.repeat(review.rating)}</span>
            </div>
            <p style={{ color: '#555', fontSize: '0.9rem' }}>{review.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}