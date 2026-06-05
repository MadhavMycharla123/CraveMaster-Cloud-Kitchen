import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';

const Gallery = () => {
  const [lightboxImg, setLightboxImg] = useState(null);

  const galleryItems = [
    {
      src: '/pizza_featured.png',
      alt: 'Artisanal Veg Pizza',
      category: 'Pizzas',
      span: 'md:col-span-2 md:row-span-2'
    },
    {
      src: '/burger_featured.png',
      alt: 'Double Cheese Chicken Burger',
      category: 'Burgers',
      span: 'md:col-span-1 md:row-span-1'
    },
    {
      src: '/shake_featured.png',
      alt: 'Gourmet Brownie Shake',
      category: 'Thick Shakes',
      span: 'md:col-span-1 md:row-span-2'
    },
    {
      src: '/kitchen_clean.png',
      alt: 'State of the art Cloud Kitchen',
      category: 'Kitchen Safety',
      span: 'md:col-span-1 md:row-span-1'
    },
    {
      src: '/packaging_premium.png',
      alt: 'Tamper Proof Hot Delivery Bags',
      category: 'Packaging',
      span: 'md:col-span-2 md:row-span-1'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-brand-orange">
            KITCHEN TO DOORSTEP
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-brand-light font-serif">
            CraveMaster Kitchen Gallery
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto rounded-full mt-4" />
          <p className="text-brand-silver text-sm sm:text-base pt-2">
            Take a look at our premium quality dishes, hygienic kitchen, and hot-seal delivery packaging bags.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[200px] sm:auto-rows-[250px]">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setLightboxImg(item)}
              className={`group relative overflow-hidden rounded-3xl cursor-pointer border border-white/5 bg-brand-gray/30 ${item.span}`}
            >
              {/* Image */}
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Glass overlay */}
              <div className="absolute inset-0 bg-brand-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-left">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-brand-yellow">
                      {item.category}
                    </span>
                    <h4 className="text-base font-bold text-brand-light">
                      {item.alt}
                    </h4>
                  </div>
                  <div className="p-3 bg-brand-orange rounded-2xl text-brand-black shadow-lg">
                    <Eye size={18} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-10 transition-opacity">
          {/* Close Overlay Click */}
          <div className="absolute inset-0 cursor-pointer" onClick={() => setLightboxImg(null)} />
          
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-brand-gray text-brand-light hover:bg-brand-orange hover:text-brand-black transition-colors z-50 cursor-pointer"
          >
            <X size={24} />
          </button>

          <div className="relative max-w-4xl max-h-[80vh] w-full flex flex-col items-center z-10 space-y-4">
            <img
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              className="max-w-full max-h-[70vh] rounded-3xl object-contain border border-white/10 shadow-2xl animate-scale-up"
            />
            <div className="text-center">
              <span className="text-xs font-black text-brand-orange uppercase tracking-wider block">
                {lightboxImg.category}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-brand-light mt-1">
                {lightboxImg.alt}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
