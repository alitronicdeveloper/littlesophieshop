import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, selectedColor, selectedSize, quantity = 1) => {
    const key = `${product.id}-${selectedColor || 'default'}-${selectedSize || 'default'}`;
    setCart(prev => {
      const existing = prev.find(item => item.key === key);
      if (existing) {
        return prev.map(item =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, selectedColor: selectedColor || 'Default', selectedSize: selectedSize || 'One Size', quantity, key }];
    });
  };

  const removeFromCart = (key) => {
    setCart(prev => prev.filter(item => item.key !== key));
  };

  const updateQuantity = (key, quantity) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart(prev => prev.map(item => (item.key === key ? { ...item, quantity } : item)));
  };

  const clearCart = () => setCart([]);

  const saveOrder = (order) => {
    const existingOrders = JSON.parse(localStorage.getItem('little_sophie_orders') || '[]');
    const newOrder = {
      ...order,
      date: new Date().toLocaleDateString(),
      status: 'Imewasilishwa'
    };
    existingOrders.unshift(newOrder);
    localStorage.setItem('little_sophie_orders', JSON.stringify(existingOrders));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      saveOrder,
      totalItems, 
      totalPrice 
    }}>
      {children}
    </CartContext.Provider>
  );
};