import React from 'react';
import { ShieldCheck, HelpCircle } from 'lucide-react';

const WhatsAppCTA = () => {
  const handleOrderClick = () => {
    const phone = '918333089165';
    const text = encodeURIComponent("Hi CraveMaster! I would like to order delicious food from your cloud kitchen. Can you please send the menu?");
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <section className="py-16 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner container */}
        <div className="relative rounded-3xl overflow-hidden glass-card p-8 sm:p-12 lg:p-16 text-center space-y-6 max-w-5xl mx-auto border border-brand-orange/20 shadow-2xl">
          {/* Subtle Orange Glow Backdrop */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-orange/10 via-transparent to-brand-yellow/10 pointer-events-none" />
          
          <div className="flex justify-center">
            <div className="p-4 rounded-full bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30 animate-pulse flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.556 0 10.064-4.513 10.068-10.075.002-2.693-1.04-5.223-2.928-7.113-1.889-1.888-4.399-2.928-7.093-2.929-5.57 0-10.08 4.516-10.084 10.074-.002 1.83.473 3.61 1.378 5.17l-.986 3.604 3.712-.976zm11.026-6.196c-.292-.145-1.728-.853-1.996-.952-.269-.099-.465-.148-.661.147-.197.295-.76.953-.93 1.149-.17.197-.341.221-.633.076-.29-.145-1.229-.453-2.34-1.444-.863-.77-1.447-1.72-1.616-2.012-.17-.293-.018-.452.128-.596.13-.13.291-.341.436-.51.146-.172.196-.294.293-.49.097-.197.049-.369-.024-.516-.073-.147-.661-1.592-.905-2.178-.239-.575-.48-.497-.66-.506-.17-.008-.367-.01-.564-.01-.196 0-.517.073-.787.369-.27.295-1.028 1.005-1.028 2.451 0 1.446 1.052 2.84 1.199 3.037.147.196 2.071 3.163 5.019 4.437.701.303 1.248.485 1.675.62.705.224 1.346.193 1.853.117.564-.085 1.728-.707 1.974-1.39.247-.683.247-1.27.172-1.39-.074-.118-.27-.19-.562-.338z" />
              </svg>
            </div>
          </div>

          <div className="space-y-2.5 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-brand-light">
              Order Directly on WhatsApp
            </h2>
            <p className="text-sm sm:text-base text-brand-silver leading-relaxed">
              Skip the middleman and high food delivery app markups! Order directly from CraveMaster Cloud Kitchen on WhatsApp for faster prep times, free delivery, and customized meals.
            </p>
          </div>

          {/* Key details list */}
          <div className="flex flex-wrap justify-center gap-6 py-2 text-sm font-semibold text-brand-silver">
            <div className="flex items-center space-x-2">
              <ShieldCheck size={16} className="text-brand-orange" />
              <span>Zero Service Fees</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck size={16} className="text-brand-yellow" />
              <span>Direct Kitchen Updates</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck size={16} className="text-brand-orange" />
              <span>Custom Taste Adjustments</span>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={handleOrderClick}
              className="px-10 py-4.5 bg-[#25D366] hover:bg-[#25D366]/90 text-white font-black text-sm uppercase tracking-wider rounded-2xl flex items-center justify-center space-x-2.5 mx-auto transition-transform hover:scale-105 active:scale-98 cursor-pointer shadow-lg hover:shadow-[#25D366]/30"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.556 0 10.064-4.513 10.068-10.075.002-2.693-1.04-5.223-2.928-7.113-1.889-1.888-4.399-2.928-7.093-2.929-5.57 0-10.08 4.516-10.084 10.074-.002 1.83.473 3.61 1.378 5.17l-.986 3.604 3.712-.976zm11.026-6.196c-.292-.145-1.728-.853-1.996-.952-.269-.099-.465-.148-.661.147-.197.295-.76.953-.93 1.149-.17.197-.341.221-.633.076-.29-.145-1.229-.453-2.34-1.444-.863-.77-1.447-1.72-1.616-2.012-.17-.293-.018-.452.128-.596.13-.13.291-.341.436-.51.146-.172.196-.294.293-.49.097-.197.049-.369-.024-.516-.073-.147-.661-1.592-.905-2.178-.239-.575-.48-.497-.66-.506-.17-.008-.367-.01-.564-.01-.196 0-.517.073-.787.369-.27.295-1.028 1.005-1.028 2.451 0 1.446 1.052 2.84 1.199 3.037.147.196 2.071 3.163 5.019 4.437.701.303 1.248.485 1.675.62.705.224 1.346.193 1.853.117.564-.085 1.728-.707 1.974-1.39.247-.683.247-1.27.172-1.39-.074-.118-.27-.19-.562-.338z" />
              </svg>
              <span>Chat & Order Now</span>
            </button>
            <span className="text-[10px] text-brand-silver/50 block mt-3.5 uppercase tracking-widest font-black">
              WhatsApp Order Number: +91 8333089165
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default WhatsAppCTA;
