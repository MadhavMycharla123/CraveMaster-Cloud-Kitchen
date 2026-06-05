import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';

const Navbar = () => {
  const { totalItems, setIsOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Menu', href: '#menu' },
    { name: 'Combos', href: '#combos' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-panel py-3 shadow-lg border-b border-white/5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 flex flex-col">
            <a href="#home" className="flex items-center space-x-2">
              <span className="text-2xl font-black tracking-tight text-gradient">
                CRAVEMASTER
              </span>
            </a>
            <span className="text-[10px] text-brand-yellow font-bold uppercase tracking-widest -mt-1">
              Cloud Kitchen • Vizag
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-brand-silver hover:text-brand-orange transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            {/* Call Now */}
            <a
              href="tel:8333089165"
              className="hidden lg:flex items-center space-x-2 text-sm font-semibold text-brand-light bg-brand-gray/50 hover:bg-brand-orange/20 border border-white/10 hover:border-brand-orange/50 px-4 py-2 rounded-full transition-all duration-300"
            >
              <Phone size={14} className="text-brand-orange" />
              <span>8333089165</span>
            </a>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative p-2.5 rounded-full bg-brand-gray/80 hover:bg-brand-orange text-brand-light hover:text-brand-black transition-all duration-300 border border-white/10 hover:border-brand-orange hover:scale-105 cursor-pointer"
              aria-label="Open Cart"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-yellow text-[10px] font-black text-brand-black border-2 border-brand-black animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-brand-silver hover:text-brand-light focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-white/5 animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="block px-3 py-3 rounded-md text-base font-medium text-brand-silver hover:text-brand-light hover:bg-brand-orange/10 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:8333089165"
              className="flex items-center space-x-2 px-3 py-3 rounded-md text-base font-medium text-brand-orange hover:bg-brand-orange/10"
            >
              <Phone size={18} />
              <span>Call: 8333089165</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
