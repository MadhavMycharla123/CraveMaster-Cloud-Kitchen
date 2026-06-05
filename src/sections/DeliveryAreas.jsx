import React from 'react';
import { MapPin, Navigation, Clock, ShieldCheck } from 'lucide-react';

const DeliveryAreas = () => {
  const areas = [
    { name: 'Shankarmatam', distance: '0.5 KM', time: '10-15 Min', status: 'Immediate Zone' },
    { name: 'MVP Colony', distance: '2.8 KM', time: '20-25 Min', status: 'Free Delivery' },
    { name: 'Maddilapalem', distance: '1.9 KM', time: '15-20 Min', status: 'Free Delivery' },
    { name: 'Venkojipalem', distance: '3.2 KM', time: '22-28 Min', status: 'Free Delivery' },
    { name: 'Isukathota', distance: '3.8 KM', time: '25-30 Min', status: 'Free Delivery' },
    { name: 'Hanumanthawaka', distance: '4.5 KM', time: '30-35 Min', status: 'Standard Zone' }
  ];

  return (
    <section id="delivery-areas" className="py-20 bg-brand-black relative">
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-brand-orange/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-brand-orange">
            ZIP ZONE COVERAGE
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-brand-light font-serif">
            Our Delivery Areas in Vizag
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto rounded-full mt-4" />
          <p className="text-brand-silver text-sm sm:text-base pt-2">
            Located in the heart of Visakhapatnam, we deliver piping hot food across major surrounding neighborhoods.
          </p>
        </div>

        {/* Outer Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Interactive Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {areas.map((area, idx) => (
              <div
                key={idx}
                className="glass-card hover:glass-card-hover p-5 rounded-2xl flex items-center justify-between border border-white/5 hover:border-brand-orange/30 transition-all duration-300 hover:scale-[1.01] group text-left"
              >
                <div className="flex items-center space-x-3.5">
                  {/* Pin container */}
                  <div className="p-3 rounded-xl bg-brand-gray/80 text-brand-orange group-hover:bg-brand-orange group-hover:text-brand-black transition-colors duration-300">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-brand-light group-hover:text-brand-orange transition-colors">
                      {area.name}
                    </h4>
                    <span className="text-[10px] font-black tracking-wider uppercase text-brand-yellow">
                      {area.status}
                    </span>
                  </div>
                </div>

                {/* Details side */}
                <div className="text-right space-y-1">
                  <div className="flex items-center justify-end space-x-1 text-xs font-bold text-brand-light">
                    <Navigation size={10} className="text-brand-orange" />
                    <span>{area.distance}</span>
                  </div>
                  <div className="flex items-center justify-end space-x-1 text-[10px] font-semibold text-brand-silver">
                    <Clock size={10} />
                    <span>{area.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Radar/Mock Map Card */}
          <div className="lg:col-span-5 relative w-full h-80 sm:h-96 rounded-3xl overflow-hidden border border-white/10 glass-panel p-6 flex flex-col justify-between">
            {/* Visual background radar */}
            <div className="absolute inset-0 bg-brand-black/40 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-brand-orange/15 rounded-full animate-ping pointer-events-none" style={{ animationDuration: '4s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-brand-orange/20 rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border border-brand-orange/30 rounded-full pointer-events-none" />
            
            {/* Radar Sweeping line */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-brand-orange/10 pointer-events-none bg-gradient-to-tr from-brand-orange/0 via-brand-orange/0 to-brand-orange/10 animate-spin-slow" />

            {/* Glowing Center Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
              <div className="p-2.5 rounded-full bg-brand-orange text-brand-black border-4 border-brand-black animate-bounce shadow-xl shadow-brand-orange/40">
                <MapPin size={20} className="fill-current" />
              </div>
              <span className="text-[10px] font-black bg-brand-orange text-brand-black px-2 py-0.5 rounded-md mt-1.5 uppercase shadow-md border border-brand-black">
                Kitchen
              </span>
            </div>

            {/* Radar status card header */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
                <span className="text-xs font-bold text-brand-light">Radar Online</span>
              </div>
              <span className="text-[9px] font-black bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow px-2 py-0.5 rounded-md uppercase">
                Free Delivery Zone
              </span>
            </div>

            {/* Radar status card footer */}
            <div className="relative z-10 bg-brand-black/80 backdrop-blur-md border border-white/5 rounded-2xl p-4 text-left space-y-1">
              <h5 className="text-sm font-bold text-brand-light flex items-center space-x-1.5">
                <ShieldCheck size={14} className="text-brand-orange" />
                <span>3–5 KM Radius Coverage</span>
              </h5>
              <p className="text-[11px] text-brand-silver">
                Free delivery within 3–5 KM. Standard delivery charges will apply for orders beyond a 5 KM radius. Hot & fresh promise.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default DeliveryAreas;
