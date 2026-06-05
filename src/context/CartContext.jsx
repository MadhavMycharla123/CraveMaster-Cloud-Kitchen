import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cravemaster_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse saved cart', e);
      }
    }
  }, []);

  // Save cart to localStorage on changes
  useEffect(() => {
    localStorage.setItem('cravemaster_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    // Open drawer on add
    setIsOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const getWhatsAppMessage = (address = '', instructions = '', paymentMethod = 'UPI / Cash on Delivery') => {
    let msg = `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `🔥 *CRAVEMASTER CLOUD KITCHEN* 🔥\n`;
    msg += `     _Good Food • Good Mood_\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n\n`;
    msg += `🛍️ *YOUR CUSTOM ORDER DETAILS*\n`;
    msg += `────────────────────\n`;
    
    cart.forEach((item) => {
      const emoji = item.category === 'pizzas' ? '🍕' : item.category === 'burgers' ? '🍔' : '🥤';
      msg += `${emoji} *${item.quantity}x* ${item.name} - ₹${item.price * item.quantity}\n`;
    });
    
    msg += `────────────────────\n`;
    msg += `📋 *Summary Info:*\n`;
    msg += `• *Total Items:* ${totalItems}\n`;
    msg += `• *Grand Total:* ₹${totalPrice}\n\n`;
    
    if (address) {
      msg += `📍 *Delivery Address:*\n${address}\n\n`;
    } else {
      msg += `📍 *Delivery Address:*\n[Please write your address here]\n\n`;
    }
    
    if (instructions) {
      msg += `📝 *Instructions:* ${instructions}\n\n`;
    }
    
    msg += `💳 *Payment Mode:* ${paymentMethod}\n`;
    msg += `🚀 _Please confirm my order and share the ETA!_`;
    
    return encodeURIComponent(msg);
  };

  const checkoutOnWhatsApp = (address = '', instructions = '', paymentMethod = 'UPI / Cash on Delivery') => {
    const phone = '918333089165';
    const message = getWhatsAppMessage(address, instructions, paymentMethod);
    const url = `https://wa.me/${phone}?text=${message}`;
    window.open(url, '_blank');
  };

  // Pre-configured WhatsApp order for a single item
  const orderSingleItemOnWhatsApp = (item) => {
    const phone = '918333089165';
    let msg = `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `🔥 *CRAVEMASTER CLOUD KITCHEN* 🔥\n`;
    msg += `     _Good Food • Good Mood_\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n\n`;
    msg += `🍕 *QUICK ORDER DETAILS*\n`;
    msg += `────────────────────\n`;
    const emoji = item.category === 'pizzas' ? '🍕' : item.category === 'burgers' ? '🍔' : '🥤';
    msg += `${emoji} *1x* ${item.name} - ₹${item.price}\n`;
    msg += `────────────────────\n`;
    msg += `💰 *Grand Total:* ₹${item.price}\n\n`;
    msg += `📍 *Delivery Address:*\n[Please write your address here]\n\n`;
    msg += `💳 *Payment Mode:* UPI / Cash on Delivery\n`;
    msg += `🚀 _Please confirm my order and share the ETA!_`;
    
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        setIsOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        checkoutOnWhatsApp,
        orderSingleItemOnWhatsApp,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
