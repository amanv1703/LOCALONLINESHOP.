import React, { createContext, useContext, useState, useEffect } from 'react';

const StitchContext = createContext();

export const useStitch = () => {
  const context = useContext(StitchContext);
  if (!context) {
    throw new Error('useStitch must be used within a StitchProvider');
  }
  return context;
};

export const StitchProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('stitch_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  
  const [user, setUser] = useState({
    name: 'Julian Vibe',
    email: 'julian@vibe.fashion',
    tier: 'Stitch Gold Elite',
    points: 8420,
    address: '42 Orchid Boulevard, Tech District, Bangalore',
    orders: [
      { id: 'ORD-8941', date: 'May 20, 2026', total: 4998, status: 'Delivered' },
      { id: 'ORD-7230', date: 'April 14, 2026', total: 2199, status: 'Delivered' },
    ]
  });

  useEffect(() => {
    localStorage.setItem('stitch_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, size) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(item => item.product.id === product.id && item.size === size);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    // Auto-open cart drawer for extreme premium interactive feedback
    setCartOpen(true);
  };

  const removeFromCart = (productId, size) => {
    setCart((prev) => prev.filter(item => !(item.product.id === productId && item.size === size)));
  };

  const updateQuantity = (productId, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCart((prev) => prev.map(item => 
      (item.product.id === productId && item.size === size) 
        ? { ...item, quantity } 
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <StitchContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartOpen,
      setCartOpen,
      profileOpen,
      setProfileOpen,
      user,
      setUser
    }}>
      {children}
    </StitchContext.Provider>
  );
};
