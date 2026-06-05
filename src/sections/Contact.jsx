import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, Share2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    
    // Simulate form submission
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-brand-dark relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-orange/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-brand-orange">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-brand-light font-serif">
            Contact CraveMaster
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto rounded-full mt-4" />
          <p className="text-brand-silver text-sm sm:text-base pt-2">
            Have questions about group orders, event catering, or delivery zones? Send us a message or call directly.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info & Map Column */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6 text-left">
              {/* Address card */}
              <div className="flex items-start space-x-4 p-5 rounded-2xl bg-brand-gray/30 border border-white/5">
                <MapPin size={22} className="text-brand-orange flex-shrink-0 mt-1" />
                <div className="space-y-1">
                  <h4 className="font-extrabold text-brand-light text-sm">Our Location</h4>
                  <p className="text-xs text-brand-silver leading-relaxed">
                    Star Enterprises Building, 2nd Floor, <br />
                    Beside Maruti Suzuki Spare Parts Store, <br />
                    Shankarmatam Road, Near Madhura Inn, <br />
                    Visakhapatnam, Andhra Pradesh, India - 530016
                  </p>
                </div>
              </div>

              {/* Call card */}
              <div className="flex items-start space-x-4 p-5 rounded-2xl bg-brand-gray/30 border border-white/5">
                <Phone size={20} className="text-brand-yellow flex-shrink-0 mt-1" />
                <div className="space-y-1">
                  <h4 className="font-extrabold text-brand-light text-sm">Call/WhatsApp</h4>
                  <p className="text-xs text-brand-orange font-bold text-lg">
                    8333089165
                  </p>
                  <p className="text-[10px] text-brand-silver">
                    Kitchen Hotline (Orders & Support)
                  </p>
                </div>
              </div>

              {/* Hours card */}
              <div className="flex items-start space-x-4 p-5 rounded-2xl bg-brand-gray/30 border border-white/5">
                <Clock size={20} className="text-brand-orange flex-shrink-0 mt-1" />
                <div className="space-y-1">
                  <h4 className="font-extrabold text-brand-light text-sm">Business Hours</h4>
                  <p className="text-xs text-brand-silver">
                    Everyday: <span className="text-brand-yellow font-bold">5:00 PM – 2:00 AM</span>
                  </p>
                  <p className="text-[10px] text-brand-silver">
                    Including holidays & weekends
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links Panel */}
            <div className="flex items-center space-x-4 p-5 rounded-2xl bg-brand-gray/30 border border-white/5 text-left">
              <span className="text-xs font-black uppercase text-brand-silver tracking-wider">Follow Us:</span>
              <div className="flex items-center space-x-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-brand-gray hover:bg-brand-orange text-brand-silver hover:text-brand-black transition-colors flex items-center justify-center"
                  aria-label="Instagram"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-brand-gray hover:bg-brand-orange text-brand-silver hover:text-brand-black transition-colors flex items-center justify-center"
                  aria-label="Facebook"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <button
                  onClick={() => {
                    navigator.share({
                      title: 'CraveMaster Cloud Kitchen',
                      text: 'Order delicious Pizzas, Burgers and Thick Shakes in Visakhapatnam!',
                      url: window.location.href
                    }).catch(console.error);
                  }}
                  className="p-2.5 rounded-xl bg-brand-gray hover:bg-brand-orange text-brand-silver hover:text-brand-black transition-colors cursor-pointer"
                >
                  <Share2 size={18} />
                </button>
              </div>
            </div>

          </div>

          {/* Form & Map Embed Column */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            {/* Google Map Iframe */}
            <div className="w-full h-64 rounded-3xl overflow-hidden border border-white/5 relative bg-brand-black/20">
              <iframe
                title="CraveMaster Cloud Kitchen Location Map"
                src="https://maps.google.com/maps?q=Shankarmatam%20Road,%20Beside%20Maruti%20Suzuki%20Spare%20Parts,%20Visakhapatnam&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(80%)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Visual Form */}
            <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8 space-y-4 text-left border border-white/5">
              <h3 className="text-base font-extrabold text-brand-light uppercase tracking-wider mb-2">
                Send Direct Message
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-4 py-3 text-sm bg-brand-black border border-white/5 focus:border-brand-orange rounded-xl text-brand-light focus:outline-none transition-colors placeholder:text-brand-silver/30"
                />
                
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email Address"
                  className="w-full px-4 py-3 text-sm bg-brand-black border border-white/5 focus:border-brand-orange rounded-xl text-brand-light focus:outline-none transition-colors placeholder:text-brand-silver/30"
                />
              </div>

              <textarea
                required
                rows={3}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full px-4 py-3 text-sm bg-brand-black border border-white/5 focus:border-brand-orange rounded-xl text-brand-light focus:outline-none transition-colors placeholder:text-brand-silver/30"
              />

              <button
                type="submit"
                disabled={isSent}
                className={`w-full sm:w-auto px-6 py-3.5 ${
                  isSent ? 'bg-green-600' : 'bg-brand-orange hover:bg-brand-orange/95'
                } text-brand-black font-black uppercase text-xs rounded-xl flex items-center justify-center space-x-2 transition-all hover:scale-[1.01] cursor-pointer`}
              >
                {isSent ? (
                  <span>Message Sent Successfully!</span>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
