import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, ChevronRight, Phone, Award, ShieldCheck, Zap } from 'lucide-react';

const Hero = () => {
  const { setIsOpen } = useCart();

  return (
    <section id="home" className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden bg-brand-black">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-orange/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-brand-yellow/10 blur-[120px] pointer-events-none" />
      
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Delivery Badge */}
            <div className="inline-flex items-center space-x-2 bg-brand-orange/10 border border-brand-orange/30 px-4.5 py-2 rounded-full text-brand-orange text-xs font-black tracking-wider uppercase animate-pulse">
              <Zap size={12} className="fill-current" />
              <span>Free Delivery within 3–5 KM • Charges Apply Beyond 5 KM</span>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-brand-light">
                CRAVEMASTER <br />
                <span className="text-gradient orange-glow-text">CLOUD KITCHEN</span>
              </h1>
              <p className="text-xl sm:text-2xl font-serif italic text-brand-yellow font-medium">
                Good Food • Good Mood
              </p>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-brand-silver font-medium max-w-xl leading-relaxed">
              Freshly Prepared • Hygienically Packed • Fast Delivery. <br />
              Bringing gourmet pizzas, artisanal burgers, and thick milkshakes directly to your doorstep in Visakhapatnam.
            </p>

            {/* Customer Rating */}
            <div className="flex items-center space-x-3 pt-2">
              <div className="flex text-brand-yellow text-lg font-bold">⭐⭐⭐⭐⭐</div>
              <p className="text-sm font-semibold text-brand-silver">
                Rated <span className="text-brand-light">5.0 Stars</span> by 1,200+ Happy Customers
              </p>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={() => setIsOpen(true)}
                className="px-8 py-4 bg-brand-orange hover:bg-brand-orange/90 text-brand-black font-black uppercase tracking-wider text-sm rounded-2xl flex items-center justify-center space-x-2 transition-all hover:scale-[1.02] cursor-pointer shadow-lg orange-glow"
              >
                <ShoppingBag size={16} />
                <span>Order on WhatsApp</span>
              </button>

              <a
                href="#menu"
                className="px-8 py-4 bg-brand-gray/50 hover:bg-brand-orange/15 text-brand-light hover:text-brand-orange border border-white/10 hover:border-brand-orange/50 font-bold uppercase tracking-wider text-sm rounded-2xl flex items-center justify-center space-x-2 transition-all hover:scale-[1.02]"
              >
                <span>View Menu</span>
                <ChevronRight size={16} />
              </a>

              <a
                href="tel:8333089165"
                className="px-8 py-4 bg-transparent hover:bg-white/5 text-brand-silver hover:text-brand-light border border-white/5 font-bold uppercase tracking-wider text-sm rounded-2xl flex items-center justify-center space-x-2 transition-all"
              >
                <Phone size={14} />
                <span>Call Now</span>
              </a>
            </div>

            {/* Visual Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5 max-w-lg">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="text-brand-orange flex-shrink-0" size={20} />
                <span className="text-xs font-bold text-brand-silver">100% Hygienic</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="text-brand-yellow flex-shrink-0" size={20} />
                <span className="text-xs font-bold text-brand-silver">Premium Taste</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="text-brand-orange flex-shrink-0" size={20} />
                <span className="text-xs font-bold text-brand-silver">Super Fast Delivery</span>
              </div>
            </div>

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center mt-10 lg:mt-0">
            {/* Circle backdrop */}
            <div className="absolute w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full border border-brand-orange/20 bg-brand-orange/5 animate-spin-slow pointer-events-none" />
            
            {/* Floating food image grid */}
            <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
              {/* Primary Pizza image */}
              <div className="absolute w-[220px] sm:w-[280px] z-10 animate-float">
                <img
                  src="/pizza_featured.png"
                  alt="Delicious Italian Pizza"
                  className="w-full h-auto drop-shadow-[0_20px_50px_rgba(255,90,31,0.5)] rounded-full border-4 border-brand-orange/30 object-cover aspect-square"
                />
              </div>

              {/* Burger image offset */}
              <div className="absolute bottom-0 -left-6 w-[120px] sm:w-[160px] z-20 hover:scale-105 transition-transform duration-300">
                <img
                  src="/burger_featured.png"
                  alt="Gourmet Burger"
                  className="w-full h-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] rounded-full border-2 border-brand-yellow/30 object-cover aspect-square"
                />
              </div>

              {/* Milkshake image offset */}
              <div className="absolute top-0 -right-6 w-[100px] sm:w-[130px] z-20 hover:scale-105 transition-transform duration-300">
                <img
                  src="/shake_featured.png"
                  alt="Thick Shake"
                  className="w-full h-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] rounded-full border-2 border-white/20 object-cover aspect-square"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
