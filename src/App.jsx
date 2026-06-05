import React from 'react';
import SEO from './components/SEO';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import FloatingActions from './components/FloatingActions';
import Hero from './sections/Hero';
import WhyChooseUs from './sections/WhyChooseUs';
import Menu from './sections/Menu';
import Combos from './sections/Combos';
import Gallery from './sections/Gallery';
import Reviews from './sections/Reviews';
import DeliveryAreas from './sections/DeliveryAreas';
import WhatsAppCTA from './sections/WhatsAppCTA';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-brand-black text-brand-light font-sans selection:bg-brand-orange selection:text-brand-black">
      {/* Search Engine Optimization Meta tags */}
      <SEO />

      {/* Global Navigation Header */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Why Choose Us Features */}
        <WhyChooseUs />

        {/* 3. Featured Menu */}
        <Menu />

        {/* 4. Combo Offers */}
        <Combos />

        {/* 5. Gallery Section */}
        <Gallery />

        {/* 6. Customer Reviews Slider */}
        <Reviews />

        {/* 7. Delivery Areas Radar Coverage */}
        <DeliveryAreas />

        {/* 8. WhatsApp Quick Order Banner */}
        <WhatsAppCTA />

        {/* 9. Contact Info & Location Map */}
        <Contact />
      </main>

      {/* Global Page Footer */}
      <Footer />

      {/* Shopping Cart Drawer Side overlay */}
      <CartDrawer />

      {/* Floating Action elements (WhatsApp chat, Mobile Action bar) */}
      <FloatingActions />
    </div>
  );
}

export default App;
