import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Star, Flame } from 'lucide-react';

const Menu = () => {
  const { addToCart, orderSingleItemOnWhatsApp } = useCart();
  const [activeTab, setActiveTab] = useState('pizzas');

  const [query,setQuery] = useState('');
  const [sort,setSort] = useState('menu');
  const menuItems = {
    pizzas: [
      { id: 'p1', name: 'Veg Supreme Pizza', price: 169, description: 'Topped with double mozzarella, olives, sweet corn, bell peppers, onions and fresh basil.', category: 'pizzas', badge: 'Popular', image: '/pizza_veg_supreme.png' },
      { id: 'p2', name: 'Paneer Tikka Pizza', price: 189, description: 'Marinated paneer tikka chunks, capsicum, onions, mozzarella cheese, and signature tikka sauce.', category: 'pizzas', badge: 'Chef Special', image: '/pizza_paneer_tikka.png' },
      { id: 'p3', name: 'Chicken Tikka Pizza', price: 209, description: 'Tender chicken tikka, spiced onions, red peppers, loaded mozzarella, and spicy makhani sauce.', category: 'pizzas', badge: 'Best Seller', image: '/pizza_chicken_tikka.png' },
      { id: 'p4', name: 'Chicken Supreme Pizza', price: 229, description: 'Packed with roasted chicken chunks, smoked chicken slices, mushrooms, capsicum, and olives.', category: 'pizzas', badge: 'Premium', image: '/pizza_chicken_supreme.png' },
      { id: 'p5', name: 'Peri Peri Chicken Pizza', price: 249, description: 'Hot peri-peri spiced chicken, jalapeños, onions, red paprika, and a drizzle of peri-peri mayo.', category: 'pizzas', badge: 'Spicy', image: '/pizza_peri_peri.png', isSpicy: true },
    ],
    burgers: [
      { id: 'b1', name: 'Classic Veg Burger', price: 79, description: 'Crispy vegetable patty, cucumber, tomatoes, lettuce, and our classic burger sauce.', category: 'burgers', badge: 'Value Buy', image: '/burger_classic_veg.png' },
      { id: 'b2', name: 'Cheese Veg Burger', price: 99, description: 'Our signature veg patty layered with melting cheddar cheese slices, gherkins, onion and relish.', category: 'burgers', badge: 'Popular', image: '/burger_cheese_veg.png' },
      { id: 'b3', name: 'Classic Chicken Burger', price: 119, description: 'Juicy golden fried chicken breast patty, crisp lettuce, red onion slices, and chef special mayo.', category: 'burgers', badge: 'Popular', image: '/burger_classic_chicken.png' },
      { id: 'b4', name: 'Chicken Cheese Burger', price: 139, description: 'Crispy fried chicken patty topped with double melting cheese slices, garlic mayo, and lettuce.', category: 'burgers', badge: 'Best Seller', image: '/burger_chicken_cheese.png' },
    ],
    thickshakes: [
      { id: 'ts1', name: 'Strawberry Thick Shake', price: 119, description: 'Artisanal milkshake made with real strawberries, thick cream, and double-churned ice cream.', category: 'thickshakes', badge: 'Sweet Classic', image: '/shake_strawberry.png' },
      { id: 'ts2', name: 'Mango Thick Shake', price: 129, description: 'Thick, creamy blend of organic alphanso mango pulp, ice cream, topped with fresh mango pieces.', category: 'thickshakes', badge: 'Seasonal Choice', image: '/shake_mango.png' },
      { id: 'ts3', name: 'Hazelnut Brownie Thick Shake', price: 149, description: 'Rich hazelnut spread, dark chocolate brownie crumbs, vanilla ice cream, and whipped cream.', category: 'thickshakes', badge: 'Best Seller', image: '/shake_hazelnut_brownie.png' },
      { id: 'ts4', name: 'Chocolate Mud Thick Shake', price: 139, description: 'Indulgent, ultra-thick chocolate shake loaded with chocolate fudge, cookies, and chocolate shavings.', category: 'thickshakes', badge: 'Choco Bomb', image: '/shake_chocolate_mud.png' },
      { id: 'ts5', name: 'KitKat Caramel Thick Shake', price: 149, description: 'Crushed KitKat wafers, rich caramel syrup, milk, vanilla bean scoop, and caramel drizzle.', category: 'thickshakes', badge: 'Premium', image: '/shake_oreo_caramel.png' },
    ],
    milkshakes: [
      { id: 'ms1', name: 'Strawberry Milkshake', price: 99, description: 'Sweet strawberry crush blended perfectly with cold milk and sweet strawberry ice cream.', category: 'milkshakes', badge: 'Classic', image: '/shake_strawberry.png' },
      { id: 'ms2', name: 'Mango Milkshake', price: 109, description: 'Creamy cold mango shake, rich in flavor, blended with real mango cream and organic milk.', category: 'milkshakes', badge: 'Sweet Classic', image: '/shake_mango.png' },
      { id: 'ms3', name: 'Hazelnut Brownie Milkshake', price: 129, description: 'Creamy milkshake blended with Nutella spread and chunks of chocolate fudge brownie.', category: 'milkshakes', badge: 'Choco Delish', image: '/shake_hazelnut_brownie.png' },
      { id: 'ms4', name: 'Chocolate Mud Milkshake', price: 119, description: 'Rich chocolate milkshake blended with double chocolate syrup and premium chocolate flakes.', category: 'milkshakes', badge: 'Choco Delish', image: '/shake_chocolate_mud.png' },
      { id: 'ms5', name: 'Oreo Hazelnut Milkshake', price: 129, description: 'Oreo cookie crunch blended with hazelnut spread, creamy vanilla ice cream, and cold milk.', category: 'milkshakes', badge: 'Oreo Lover', image: '/shake_oreo_caramel.png' },
    ],
  };

  const tabs = [
    { id: 'pizzas', name: 'Pizzas' },
    { id: 'burgers', name: 'Burgers' },
    { id: 'thickshakes', name: 'Thick Shakes' },
    { id: 'milkshakes', name: 'Milkshakes' },
  ];

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = (terms.length ? Object.values(menuItems).flat() : menuItems[activeTab]).filter(item => {
    const text = [item.name,item.description,item.category].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
  if (sort !== 'menu') visible.sort((a,b) => sort === 'low' ? a.price-b.price : b.price-a.price);
  return (
    <section id="menu" className="py-20 bg-brand-black relative">
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-brand-orange/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-brand-yellow/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-brand-orange">
            OUR SPECIALTIES
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-brand-light font-serif">
            What are you craving?
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto rounded-full mt-4" />
          <p className="text-brand-silver text-sm sm:text-base pt-2">
            Browse a category or search the full menu. Add dishes to your cart and review your order before sending it on WhatsApp.
          </p>
        </div>

        <div className="mx-auto max-w-3xl rounded-2xl bg-brand-gray/40 border border-white/10 p-3 mb-5 flex flex-wrap gap-3">
          <input type="search" aria-label="Search all dishes" className="bg-brand-black text-white rounded-xl flex-1 min-w-0 w-full p-3 border border-white/20 focus:ring-2 focus:ring-brand-orange" style={{flexBasis:240}} placeholder="Search all dishes, e.g. paneer" value={query} onChange={e=>setQuery(e.target.value)} />
          <select aria-label="Sort dishes" className="bg-brand-black text-white border border-white/20 rounded-xl px-4 py-3" value={sort} onChange={e=>setSort(e.target.value)}><option value="menu">Menu order</option><option value="low">Lowest price first</option><option value="high">Highest price first</option></select>
        </div>
        <div className="flex justify-center mb-12">
          <div className="flex space-x-1 bg-brand-gray/40 border border-white/5 p-1 rounded-2xl max-w-full overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                aria-pressed={!terms.length && activeTab === tab.id} onClick={() => {setQuery('');setActiveTab(tab.id)}}
                className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  !terms.length && activeTab === tab.id
                    ? 'bg-brand-orange text-brand-black shadow-lg shadow-brand-orange/25 font-black'
                    : 'text-brand-silver hover:text-brand-light hover:bg-white/5'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        <div className="text-center mb-6 text-brand-silver" role="status">{visible.length ? visible.length + (visible.length===1?' dish':' dishes') + (terms.length?' across all categories':'') : 'No dishes match. Try a shorter search.'} {terms.length>0 && <button type="button" className="text-brand-orange p-2 font-bold" onClick={()=>setQuery('')}>Clear search</button>}</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((item) => (
            <div
              key={item.id}
              className="glass-card hover:glass-card-hover rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Product Image Panel */}
              <div className="relative aspect-video overflow-hidden group bg-brand-black/20">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Badge Overlay */}
                {item.badge && (
                  <div className="absolute top-4 left-4 bg-brand-black/80 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full flex items-center space-x-1">
                    <Star size={10} className="fill-brand-yellow text-brand-yellow" />
                    <span className="text-[10px] font-black uppercase text-brand-light tracking-wider">
                      {item.badge}
                    </span>
                  </div>
                )}

                {/* Spicy Tag */}
                {item.isSpicy && (
                  <div className="absolute top-4 right-4 bg-red-600/90 text-white px-2.5 py-1 rounded-full flex items-center space-x-1">
                    <Flame size={12} className="fill-current" />
                    <span className="text-[9px] font-black uppercase tracking-wider">SPICY</span>
                  </div>
                )}
              </div>

              {/* Product Details Panel */}
              <div className="p-6 flex-1 flex flex-col justify-between text-left">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="text-lg font-extrabold text-brand-light group-hover:text-brand-orange transition-colors duration-200">
                      {item.name}
                    </h3>
                    <span className="text-lg font-black text-brand-yellow flex-shrink-0">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className="text-xs text-brand-silver leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                {/* CTAs */}
                <div className="grid grid-cols-2 gap-3 mt-6">
                  {/* WhatsApp Quick Buy */}
                  <button
                    onClick={() => orderSingleItemOnWhatsApp(item)}
                    className="py-2.5 px-4 bg-brand-gray/60 hover:bg-brand-orange/10 border border-white/5 hover:border-brand-orange/30 text-brand-silver hover:text-brand-orange text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.556 0 10.064-4.513 10.068-10.075.002-2.693-1.04-5.223-2.928-7.113-1.889-1.888-4.399-2.928-7.093-2.929-5.57 0-10.08 4.516-10.084 10.074-.002 1.83.473 3.61 1.378 5.17l-.986 3.604 3.712-.976zm11.026-6.196c-.292-.145-1.728-.853-1.996-.952-.269-.099-.465-.148-.661.147-.197.295-.76.953-.93 1.149-.17.197-.341.221-.633.076-.29-.145-1.229-.453-2.34-1.444-.863-.77-1.447-1.72-1.616-2.012-.17-.293-.018-.452.128-.596.13-.13.291-.341.436-.51.146-.172.196-.294.293-.49.097-.197.049-.369-.024-.516-.073-.147-.661-1.592-.905-2.178-.239-.575-.48-.497-.66-.506-.17-.008-.367-.01-.564-.01-.196 0-.517.073-.787.369-.27.295-1.028 1.005-1.028 2.451 0 1.446 1.052 2.84 1.199 3.037.147.196 2.071 3.163 5.019 4.437.701.303 1.248.485 1.675.62.705.224 1.346.193 1.853.117.564-.085 1.728-.707 1.974-1.39.247-.683.247-1.27.172-1.39-.074-.118-.27-.19-.562-.338z" />
                    </svg>
                    <span>WhatsApp</span>
                  </button>

                  {/* Add to Cart */}
                  <button
                    onClick={() => addToCart(item)}
                    className="py-2.5 px-4 bg-brand-orange hover:bg-brand-orange/95 text-brand-black text-xs font-black rounded-xl flex items-center justify-center space-x-1.5 transition-all active:scale-[0.98] cursor-pointer orange-glow"
                  >
                    <ShoppingBag size={13} />
                    <span>Add to Cart</span>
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

export default Menu;
