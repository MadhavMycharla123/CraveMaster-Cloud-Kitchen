import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Phone, MessageCircle, ShoppingBag } from 'lucide-react';

const FloatingActions = () => {
  const { setIsOpen, totalItems } = useCart();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsAppClick = () => {
    const phone = '918333089165';
    const text = encodeURIComponent("Hi CraveMaster! I'm visiting your website and would like to place an order.");
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Floating WhatsApp Bubble */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 z-30 p-4 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 transition-transform duration-300 cursor-pointer hover:shadow-[#25D366]/40 hover:shadow-lg animate-bounce"
        style={{ animationDuration: '3s' }}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} fill="currentColor" />
      </button>

      {/* Mobile Sticky Bottom Action Bar */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-30 md:hidden bg-brand-black/95 backdrop-blur-md border-t border-white/10 px-4 py-3 flex items-center justify-between space-x-3 transition-transform duration-300 shadow-2xl ${
          isVisible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {/* Call Now Button */}
        <a
          href="tel:8333089165"
          className="flex-1 py-3 px-4 bg-brand-gray border border-white/5 text-brand-light font-bold text-center text-sm rounded-xl flex items-center justify-center space-x-2 active:scale-95 transition-transform"
        >
          <Phone size={16} className="text-brand-orange" />
          <span>Call Now</span>
        </a>

        {/* View Cart / Order Now Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="flex-2 py-3 px-4 bg-brand-orange text-brand-black font-black text-center text-sm rounded-xl flex items-center justify-center space-x-2 active:scale-95 transition-transform orange-glow"
        >
          <ShoppingBag size={16} />
          <span>Order Now {totalItems > 0 ? `(${totalItems})` : ''}</span>
        </button>
      </div>
    </>
  );
};

export default FloatingActions;
