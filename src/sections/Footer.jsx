import React from 'react';
import { Heart, MapPin, Phone, Mail, Navigation } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Why Choose Us', href: '#features' },
    { name: 'Menu', href: '#menu' },
    { name: 'Combos', href: '#combos' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const menuCategories = [
    { name: 'Gourmet Pizzas', href: '#menu' },
    { name: 'Juicy Burgers', href: '#menu' },
    { name: 'Creamy Thick Shakes', href: '#menu' },
    { name: 'Sweet Milkshakes', href: '#menu' },
    { name: 'Fries & Combos', href: '#combos' },
  ];

  const handleWhatsAppChat = () => {
    const phone = '918333089165';
    const text = encodeURIComponent("Hi CraveMaster! I'm visiting your website and have a query.");
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <footer className="bg-brand-black border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Footers Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Logo & About */}
          <div className="space-y-4">
            <div>
              <span className="text-xl font-black text-gradient uppercase tracking-tight block">
                CraveMaster
              </span>
              <span className="text-[10px] text-brand-yellow font-bold uppercase tracking-wider -mt-1 block">
                Cloud Kitchen • Good Mood
              </span>
            </div>
            <p className="text-xs text-brand-silver leading-relaxed">
              We prepare fresh, delicious, and highly hygienic food directly delivered toMVP Colony, Maddilapalem, Shankarmatam, and surrounding Visakhapatnam neighborhoods.
            </p>
            <button
              onClick={handleWhatsAppChat}
              className="py-2 px-4 bg-brand-orange hover:bg-brand-orange/90 text-brand-black text-xs font-black rounded-lg flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.556 0 10.064-4.513 10.068-10.075.002-2.693-1.04-5.223-2.928-7.113-1.889-1.888-4.399-2.928-7.093-2.929-5.57 0-10.08 4.516-10.084 10.074-.002 1.83.473 3.61 1.378 5.17l-.986 3.604 3.712-.976zm11.026-6.196c-.292-.145-1.728-.853-1.996-.952-.269-.099-.465-.148-.661.147-.197.295-.76.953-.93 1.149-.17.197-.341.221-.633.076-.29-.145-1.229-.453-2.34-1.444-.863-.77-1.447-1.72-1.616-2.012-.17-.293-.018-.452.128-.596.13-.13.291-.341.436-.51.146-.172.196-.294.293-.49.097-.197.049-.369-.024-.516-.073-.147-.661-1.592-.905-2.178-.239-.575-.48-.497-.66-.506-.17-.008-.367-.01-.564-.01-.196 0-.517.073-.787.369-.27.295-1.028 1.005-1.028 2.451 0 1.446 1.052 2.84 1.199 3.037.147.196 2.071 3.163 5.019 4.437.701.303 1.248.485 1.675.62.705.224 1.346.193 1.853.117.564-.085 1.728-.707 1.974-1.39.247-.683.247-1.27.172-1.39-.074-.118-.27-.19-.562-.338z" />
              </svg>
              <span>Chat With Manager</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-brand-light uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-brand-silver hover:text-brand-orange transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-brand-light uppercase tracking-wider">
              Menu Links
            </h4>
            <ul className="space-y-2 text-xs">
              {menuCategories.map((category) => (
                <li key={category.name}>
                  <a
                    href={category.href}
                    className="text-brand-silver hover:text-brand-orange transition-colors"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-brand-light uppercase tracking-wider">
              Reach Us
            </h4>
            <ul className="space-y-3 text-xs text-brand-silver">
              <li className="flex items-start space-x-2.5">
                <MapPin size={14} className="text-brand-orange flex-shrink-0 mt-0.5" />
                <span>
                  Star Enterprises, 2nd Floor, Beside Maruti Suzuki Spare Parts, Shankarmatam Road, Vizag - 530016
                </span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone size={14} className="text-brand-yellow flex-shrink-0" />
                <a href="tel:8333089165" className="hover:text-brand-orange font-bold">8333089165</a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail size={14} className="text-brand-orange flex-shrink-0" />
                <a href="mailto:cravemastervizag@gmail.com" className="hover:text-brand-orange">cravemastervizag@gmail.com</a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Navigation size={14} className="text-brand-yellow flex-shrink-0" />
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-orange underline font-semibold"
                >
                  Open in Google Maps
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* SEO Keywords taglist container */}
        <div className="border-t border-white/5 py-6">
          <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] text-brand-silver/40 font-bold uppercase tracking-wider">
            <span>Best Pizza in Visakhapatnam</span>
            <span>•</span>
            <span>Best Burgers in Vizag</span>
            <span>•</span>
            <span>Best Thick Shakes in Visakhapatnam</span>
            <span>•</span>
            <span>Cloud Kitchen in Vizag</span>
            <span>•</span>
            <span>Food Delivery Near Shankarmatam</span>
            <span>•</span>
            <span>Pizza Delivery Visakhapatnam</span>
          </div>
        </div>

        {/* Copyright Panel */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-silver/50 space-y-4 sm:space-y-0">
          <p>© {currentYear} CraveMaster Cloud Kitchen. All rights reserved.</p>
          <p className="flex items-center justify-center space-x-1">
            <span>Made with</span>
            <Heart size={10} className="fill-brand-orange text-brand-orange" />
            <span>for Vizag Food Lovers</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
