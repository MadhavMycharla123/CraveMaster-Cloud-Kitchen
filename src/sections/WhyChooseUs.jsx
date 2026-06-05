import React from 'react';
import { Leaf, ShieldAlert, Truck, DollarSign } from 'lucide-react';

const WhyChooseUs = () => {
  const cards = [
    {
      icon: <Leaf size={24} className="text-brand-orange" />,
      title: 'Fresh Ingredients',
      description: 'We source daily fresh, premium quality cheese, fresh dough, crisp vegetables, and high-quality meats to ensure every dish tastes spectacular.',
    },
    {
      icon: <ShieldAlert size={24} className="text-brand-yellow" />,
      title: 'Hygienically Packed',
      description: 'Our kitchen maintains standard sanitization protocols. Food is packed in specialized hot-seal, tamper-proof packaging to maintain hot delivery safety.',
    },
    {
      icon: <Truck size={24} className="text-brand-orange" />,
      title: 'Fast Delivery',
      description: 'Free delivery within 3-5 KM. Our delivery riders are optimized to ship packages from our kitchen straight to your home within 30-40 minutes.',
    },
    {
      icon: <DollarSign size={24} className="text-brand-yellow" />,
      title: 'Affordable Prices',
      description: 'Enjoy premium, cafe-style thick shakes, oven-fresh pizzas, and gourmet burgers without the premium markup. True value for every single craving.',
    },
  ];

  return (
    <section id="features" className="py-20 bg-brand-dark relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-orange/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-brand-orange">
            OUR PROMISE
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-brand-light font-serif">
            Why Foodies Choose CraveMaster
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto rounded-full mt-4" />
          <p className="text-brand-silver text-sm sm:text-base pt-2">
            We are redefining the cloud kitchen delivery standards in Vizag by matching restaurant flavors with lightning-fast delivery logistics.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="glass-card hover:glass-card-hover p-8 rounded-3xl transition-all duration-300 group hover:-translate-y-2 flex flex-col text-left"
            >
              {/* Icon Container */}
              <div className="p-4 rounded-2xl bg-brand-gray/80 border border-white/5 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              
              {/* Card Titles */}
              <h3 className="text-lg font-extrabold text-brand-light mb-3 group-hover:text-brand-orange transition-colors">
                {card.title}
              </h3>
              
              {/* Descriptions */}
              <p className="text-sm text-brand-silver leading-relaxed flex-1">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
