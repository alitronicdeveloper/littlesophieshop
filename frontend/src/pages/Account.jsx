import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Account() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: '', email: '', phone: '', address: '' });
  const [orders, setOrders] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('little_sophie_user');
    const savedOrders = localStorage.getItem('little_sophie_orders');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newUser = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      address: formData.get('address'),
    };
    setUser(newUser);
    setIsLoggedIn(true);
    localStorage.setItem('little_sophie_user', JSON.stringify(newUser));
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedUser = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      address: formData.get('address'),
    };
    setUser(updatedUser);
    localStorage.setItem('little_sophie_user', JSON.stringify(updatedUser));
    setIsEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('little_sophie_user');
    setIsLoggedIn(false);
    setUser({ name: '', email: '', phone: '', address: '' });
    navigate('/');
  };

  if (!isLoggedIn) {
    return (
      <div className="container">
        <h1 style={{ margin: '20px 0' }}>🔐 Ingia au Jiunge</h1>
        <form onSubmit={handleLogin} style={{ maxWidth: '500px', margin: '20px 0' }}>
          <input type="text" name="name" placeholder="Jina lako kamili" required style={{ width: '100%', padding: '12px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '8px' }} />
          <input type="email" name="email" placeholder="Barua pepe (Email)" required style={{ width: '100%', padding: '12px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '8px' }} />
          <input type="tel" name="phone" placeholder="Namba ya simu" required style={{ width: '100%', padding: '12px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '8px' }} />
          <textarea name="address" placeholder="Anuani yako" required style={{ width: '100%', padding: '12px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '8px' }} />
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Ingia / Jiunge</button>
        </form>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap' }}>
        <h1>👤 Akaunti Yangu</h1>
        <button onClick={handleLogout} style={{ background: '#dc2626', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '40px', cursor: 'pointer' }}>Ondoka</button>
      </div>

      <div style={{ background: 'white', borderRadius: '16px', padding: '20px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2>Taarifa zangu</h2>
          <button onClick={() => setIsEditing(!isEditing)} style={{ background: '#e91e63', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '40px', cursor: 'pointer' }}>
            {isEditing ? 'Ghairi' : 'Badilisha'}
          </button>
        </div>

        {isEditing ? (
          <form onSubmit={handleUpdate}>
            <input type="text" name="name" defaultValue={user.name} placeholder="Jina" required style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '8px' }} />
            <input type="email" name="email" defaultValue={user.email} placeholder="Email" required style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '8px' }} />
            <input type="tel" name="phone" defaultValue={user.phone} placeholder="Simu" required style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '8px' }} />
            <textarea name="address" defaultValue={user.address} placeholder="Anuani" required style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '8px' }} />
            <button type="submit" className="btn-primary">Hifadhi Mabadiliko</button>
          </form>
        ) : (
          <div>
            <p><strong>Jina:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Simu:</strong> {user.phone}</p>
            <p><strong>Anuani:</strong> {user.address}</p>
          </div>
        )}
      </div>

      <div style={{ background: 'white', borderRadius: '16px', padding: '20px' }}>
        <h2>📦 Historia ya Maagizo</h2>
        {orders.length === 0 ? (
          <p style={{ marginTop: '12px', color: '#666' }}>Hujafanya order yoyote bado. <a href="/products" style={{ color: '#e91e63' }}>Nunua bidhaa</a></p>
        ) : (
          orders.map((order, idx) => (
            <div key={idx} style={{ borderBottom: '1px solid #eee', padding: '12px 0' }}>
              <p><strong>Order #{idx + 1}</strong> - {order.date}</p>
              <p>Bidhaa: {order.items}</p>
              <p>Jumla: Tsh {order.total}</p>
              <p>Hali: <span style={{ color: 'green' }}>{order.status || 'Imewasilishwa'}</span></p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}