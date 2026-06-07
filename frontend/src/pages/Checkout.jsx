import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cart, totalPrice, clearCart, saveOrder } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', address: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const items = cart.map(i => `${i.name} (${i.selectedColor}, ${i.selectedSize}) x${i.quantity}`).join(', ');
    const msg = `Order from ${form.name}\nPhone: ${form.phone}\nAddress: ${form.address}\nItems: ${items}\nTotal: Tsh ${totalPrice}`;
    window.open(`https://wa.me/${form.phone.replace(/\D/g, '') || '255756815302'}?text=${encodeURIComponent(msg)}`, '_blank');
    
    saveOrder({
      items: cart.map(i => `${i.name} x${i.quantity}`).join(', '),
      total: totalPrice
    });
    
    clearCart();
    navigate('/');
  };

  return (
    <div className="container">
      <h1 style={{ margin: '20px 0' }}>Malipo</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: '500px', margin: '20px 0' }}>
        <input type="text" placeholder="Jina lako" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} style={{ display: 'block', width: '100%', padding: 12, margin: '10px 0', border: '1px solid #ddd', borderRadius: 8 }} />
        <input type="tel" placeholder="Namba ya simu" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} style={{ display: 'block', width: '100%', padding: 12, margin: '10px 0', border: '1px solid #ddd', borderRadius: 8 }} />
        <textarea placeholder="Anuani kamili" required value={form.address} onChange={e => setForm({...form, address: e.target.value})} style={{ display: 'block', width: '100%', padding: 12, margin: '10px 0', border: '1px solid #ddd', borderRadius: 8, minHeight: '100px' }} />
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>Tuma Order kwa WhatsApp</button>
      </form>
    </div>
  );
}