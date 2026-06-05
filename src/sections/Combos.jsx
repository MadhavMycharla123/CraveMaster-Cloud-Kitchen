import React from 'react';
import { useCart } from '../context/CartContext';
import { Sparkles, ShoppingBag, Gift, ArrowRight } from 'lucide-react';

const Combos = () => {
  const { addToCart } = useCart();

  const comboOffers = [
    {
      id: 'c1',
      name: 'Veg Feast Combo',
      items: ['Cheese Veg Burger', 'French Fries', 'Strawberry Milkshake'],
      price: 249,
      originalPrice: 297,
      badge: 'Bestseller',
      discount: 'Save ₹48',
      description: 'The ultimate solo veg feast featuring our cheese veg burger, crispy golden fries, and a chilled strawberry shake.',
      category: 'combos',
      image: '/burger_featured.png'
    },
    {
      id: 'c2',
      name: 'Pizza Lover Combo',
      items: ['Paneer Tikka Pizza', 'Hazelnut Brownie Thick Shake'],
      price: 299,
      originalPrice: 338,
      badge: 'Popular',
      discount: 'Save ₹39',
      description: 'Satisfy your pizza and shake cravings together with a hot Paneer Tikka pizza and a thick Hazelnut Brownie shake.',
      category: 'combos',
      image: '/pizza_featured.png'
    },
    {
      id: 'c3',
      name: 'Chicken Treat Combo',
      items: ['Classic Chicken Burger', 'French Fries', 'Chocolate Mud Thick Shake'],
      price: 329,
      originalPrice: 377,
      badge: 'Limited Offer',
      discount: 'Save ₹48',
      description: 'Our top-rated chicken burger paired with salted French fries and an indulgent Chocolate Mud thick shake.',
      category: 'combos',
      image: '/burger_featured.png'
    },
    {
      id: 'c4',
      name: 'Snacker Combo',
      items: ['Chicken Nuggets (6 Pcs)', 'French Fries', 'Oreo Hazelnut Milkshake'],
      price: 279,
      originalPrice: 318,
      badge: 'Kids Choice',
      discount: 'Save ₹39',
      description: 'Crunchy hot chicken nuggets, fries, and a sweet Oreo Hazelnut milkshake. Perfect for evening snacking.',
      category: 'combos',
      image: '/shake_featured.png'
    }
  ];

  return (
    <section id="combos" className="py-20 bg-brand-dark relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-brand-orange/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-brand-yellow flex items-center justify-center space-x-1">
            <Sparkles size={12} className="fill-brand-yellow" />
            <span>EXCITING MEAL DEALS</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-brand-light font-serif">
            CraveMaster Combo Offers
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto rounded-full mt-4" />
          <p className="text-brand-silver text-sm sm:text-base pt-2">
            Why settle for one when you can grab the combo? Handpicked favorites grouped together with amazing discount pricing.
          </p>
        </div>

        {/* Combo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {comboOffers.map((combo) => (
            <div
              key={combo.id}
              className="glass-card hover:glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center transition-all duration-300 hover:-translate-y-1 relative"
            >
              {/* Discount Badge */}
              <div className="absolute -top-3 -right-3 bg-brand-orange text-brand-black text-xs font-black px-4 py-1.5 rounded-full rotate-3 shadow-md border-2 border-brand-black flex items-center space-x-1">
                <Gift size={12} />
                <span>{combo.discount}</span>
              </div>

              {/* Combo Image */}
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border border-white/5 overflow-hidden flex-shrink-0 bg-brand-black/40">
                <img
                  src={combo.image}
                  alt={combo.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Combo Info */}
              <div className="flex-1 text-left space-y-4 w-full">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-yellow bg-brand-yellow/10 border border-brand-yellow/30 px-2.5 py-0.5 rounded-md">
                    {combo.badge}
                  </span>
                  <h3 className="text-xl font-extrabold text-brand-light pt-1.5">
                    {combo.name}
                  </h3>
                  <p className="text-xs text-brand-silver leading-relaxed">
                    {combo.description}
                  </p>
                </div>

                {/* Items Taglist */}
                <div className="flex flex-wrap gap-2">
                  {combo.items.map((item, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold text-brand-silver bg-brand-gray/50 border border-white/5 px-2 py-1 rounded-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Pricing & CTA */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-xl font-black text-brand-orange">
                      ₹{combo.price}
                    </span>
                    <span className="text-sm font-semibold text-brand-silver/50 line-through">
                      ₹{combo.originalPrice}
                    </span>
                  </div>

                  <button
                    onClick={() => addToCart({ id: combo.id, name: combo.name, price: combo.price, category: combo.category })}
                    className="py-2 px-4.5 bg-brand-orange hover:bg-brand-orange/95 text-brand-black text-xs font-black rounded-xl flex items-center space-x-1.5 transition-all hover:scale-105 cursor-pointer shadow-md"
                  >
                    <span>Get Deal</span>
                    <ArrowRight size={12} />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Combos;
