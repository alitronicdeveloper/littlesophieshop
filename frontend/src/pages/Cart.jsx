import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart, saveOrder } = useCart();
  const navigate = useNavigate();
  const [whatsappForm, setWhatsappForm] = useState({ name: '', phone: '' });
  const [showWhatsappForm, setShowWhatsappForm] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="container">
        <div className="empty-cart">
          <span className="empty-cart-icon">🛒</span>
          <h2>Kikapu kiko tupu</h2>
          <p>Ongeza bidhaa kwenye kikapu yako kuanza kununua</p>
          <Link to="/products" className="btn-primary" style={{ display: 'inline-block', marginTop: '16px' }}>Endelea kununua</Link>
        </div>
      </div>
    );
  }

  const handleWhatsAppOrder = (e) => {
    e.preventDefault();
    const items = cart.map(i => `${i.name} x${i.quantity} = Tsh ${(i.price * i.quantity).toLocaleString()}`).join('\n');
    const msg = `*ORDER MPYA - LITTLE SOPHIE SHOP*\n\nJina: ${whatsappForm.name}\nSimu: ${whatsappForm.phone}\n\nBidhaa:\n${items}\n\nJumla: Tsh ${totalPrice.toLocaleString()}\n\nAsante kwa kununua LITTLE SOPHIE SHOP!`;
    window.open(`https://wa.me/${whatsappForm.phone.replace(/\D/g, '') || '255756815302'}?text=${encodeURIComponent(msg)}`, '_blank');
    
    saveOrder({
      items: cart.map(i => `${i.name} x${i.quantity}`).join(', '),
      total: totalPrice
    });
    
    clearCart();
    navigate('/');
  };

  return (
    <div className="container">
      <h1 className="cart-title">🛍️ Kikapu changu</h1>
      
      <div className="cart-items-list">
        {cart.map(item => (
          <div key={item.key} className="cart-item">
            <div className="cart-item-img">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p className="cart-item-price">Tsh {item.price.toLocaleString()}</p>
              <div className="cart-item-actions">
                <button onClick={() => updateQuantity(item.key, item.quantity-1)} className="qty-btn">-</button>
                <span className="qty-value">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.key, item.quantity+1)} className="qty-btn">+</button>
                <button onClick={() => removeFromCart(item.key)} className="remove-btn">Ondoa</button>
              </div>
            </div>
            <div className="cart-item-total">
              Tsh {(item.price * item.quantity).toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Jumla ya Bidhaa:</span>
          <span>Tsh {totalPrice.toLocaleString()}</span>
        </div>
        <div className="summary-row total">
          <span>Jumla Kiasi:</span>
          <span>Tsh {totalPrice.toLocaleString()}</span>
        </div>

        {!showWhatsappForm ? (
          <button className="checkout-btn" onClick={() => setShowWhatsappForm(true)}>
            📱 Agiza kwa WhatsApp
          </button>
        ) : (
          <form onSubmit={handleWhatsAppOrder} className="whatsapp-form">
            <input
              type="text"
              placeholder="Jina lako kamili"
              required
              value={whatsappForm.name}
              onChange={(e) => setWhatsappForm({...whatsappForm, name: e.target.value})}
            />
            <input
              type="tel"
              placeholder="Namba yako ya WhatsApp (0756 815 302)"
              required
              value={whatsappForm.phone}
              onChange={(e) => setWhatsappForm({...whatsappForm, phone: e.target.value})}
            />
            <button type="submit" className="confirm-wa-btn">
              ✓ Thibitisha na Tuma Order
            </button>
            <button type="button" className="cancel-btn" onClick={() => setShowWhatsappForm(false)}>
              Ghairi
            </button>
          </form>
        )}
      </div>
    </div>
  );
}