import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';


const CartDrawer = () => {
  const {
    cart,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeFromCart,
    totalItems,
    totalPrice,
    checkoutOnWhatsApp,
  } = useCart();

  const [address, setAddress] = useState('');
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');

  if (!isOpen) return null;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!address.trim()) {
      alert('Please enter your delivery address to proceed.');
      return;
    }
    checkoutOnWhatsApp(address, instructions, paymentMethod);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => setIsOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md">
          {/* Drawer content */}
          <div className="h-full flex flex-col bg-brand-dark border-l border-white/5 shadow-2xl overflow-y-auto">
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between bg-brand-black">
              <div className="flex items-center space-x-2">
                <ShoppingBag size={20} className="text-brand-orange" />
                <h2 className="text-lg font-bold text-brand-light">Your Order</h2>
                <span className="bg-brand-orange/20 text-brand-orange text-xs font-semibold px-2 py-0.5 rounded-full">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'}
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full text-brand-silver hover:text-brand-light hover:bg-brand-gray transition-all cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 px-6 py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="p-4 rounded-full bg-brand-gray/50 text-brand-silver">
                    <ShoppingBag size={48} />
                  </div>
                  <div>
                    <p className="text-brand-light font-semibold text-lg">Your cart is empty</p>
                    <p className="text-brand-silver text-sm mt-1">Add items from the menu to build your meal!</p>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="mt-2 px-6 py-2.5 bg-brand-orange hover:bg-brand-orange/80 text-brand-black font-bold rounded-full transition-colors cursor-pointer"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-brand-gray/30 border border-white/5 hover:border-white/10 transition-colors"
                    >
                      <div className="flex-1 pr-4">
                        <span className="text-xs font-medium text-brand-orange uppercase tracking-wider block mb-0.5">
                          {item.category}
                        </span>
                        <h4 className="text-sm font-bold text-brand-light line-clamp-1">{item.name}</h4>
                        <p className="text-xs text-brand-yellow font-semibold mt-1">₹{item.price}</p>
                      </div>

                      <div className="flex items-center space-x-3">
                        <div className="flex items-center bg-brand-black border border-white/5 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-brand-silver hover:text-brand-light cursor-pointer"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-2 text-sm font-bold text-brand-light">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-brand-silver hover:text-brand-light cursor-pointer"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 rounded-lg text-brand-silver hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Checkout Details Form */}
                  <form onSubmit={handleCheckout} className="border-t border-white/5 pt-5 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-brand-silver uppercase tracking-wider mb-2">
                        Delivery Address <span className="text-brand-orange">*</span>
                      </label>
                      <textarea
                        required
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House No, Apartment, Landmark, MVP Colony, Vizag..."
                        className="w-full px-3 py-2 text-sm bg-brand-black border border-white/5 focus:border-brand-orange rounded-xl text-brand-light focus:outline-none transition-colors placeholder:text-brand-silver/30"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-brand-silver uppercase tracking-wider mb-2">
                        Cooking Instructions (Optional)
                      </label>
                      <input
                        type="text"
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                        placeholder="Make it extra spicy, no onion, etc."
                        className="w-full px-3 py-2 text-sm bg-brand-black border border-white/5 focus:border-brand-orange rounded-xl text-brand-light focus:outline-none transition-colors placeholder:text-brand-silver/30"
                      />
                    </div>

                    {/* Payment Method Selector */}
                    <div className="border-t border-white/5 pt-4 space-y-3">
                      <label className="block text-xs font-bold text-brand-silver uppercase tracking-wider">
                        Select Payment Method
                      </label>
                      
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('Cash on Delivery')}
                          className={`py-2 px-1 text-[10px] font-bold rounded-xl border text-center transition-all cursor-pointer ${
                            paymentMethod === 'Cash on Delivery'
                              ? 'bg-brand-orange/15 border-brand-orange text-brand-orange'
                              : 'bg-brand-black border-white/5 text-brand-silver hover:text-brand-light'
                          }`}
                        >
                          💵 Cash on Delivery (COD)
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('UPI / GPay / PhonePe')}
                          className={`py-2 px-1 text-[10px] font-bold rounded-xl border text-center transition-all cursor-pointer ${
                            paymentMethod === 'UPI / GPay / PhonePe'
                              ? 'bg-brand-orange/15 border-brand-orange text-brand-orange'
                              : 'bg-brand-black border-white/5 text-brand-silver hover:text-brand-light'
                          }`}
                        >
                          📱 UPI Apps (GPay/PhonePe)
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('Scan QR Code')}
                          className={`py-2 px-1 text-[10px] font-bold rounded-xl border text-center transition-all cursor-pointer ${
                            paymentMethod === 'Scan QR Code'
                              ? 'bg-brand-orange/15 border-brand-orange text-brand-orange'
                              : 'bg-brand-black border-white/5 text-brand-silver hover:text-brand-light'
                          }`}
                        >
                          🖼️ Scan QR Code
                        </button>
                      </div>

                      {/* Conditional payment details display */}
                      {paymentMethod === 'UPI / GPay / PhonePe' && (
                        <div className="p-3.5 rounded-xl bg-brand-black border border-brand-orange/20 text-left space-y-1.5 animate-fade-in">
                          <p className="text-[11px] text-brand-silver">
                            Pay using Google Pay, PhonePe, Paytm, or BHIM to our business UPI ID:
                          </p>
                          <div className="flex items-center justify-between bg-brand-dark px-3 py-1.5 rounded-lg border border-white/5">
                            <span className="text-xs font-mono font-bold text-brand-yellow select-all">8333089165@ybl</span>
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText('8333089165@ybl');
                                alert('UPI ID copied to clipboard!');
                              }}
                              className="text-[10px] font-black uppercase text-brand-orange hover:underline cursor-pointer"
                            >
                              Copy
                            </button>
                          </div>
                        </div>
                      )}

                      {paymentMethod === 'Scan QR Code' && (
                        <div className="p-3.5 rounded-xl bg-brand-black border border-brand-orange/20 text-center space-y-2.5 animate-fade-in flex flex-col items-center">
                          <p className="text-[11px] text-brand-silver">
                            Scan this official dynamic QR Code with GPay, PhonePe, or Paytm to complete payment:
                          </p>
                          <div className="bg-white p-2 rounded-xl w-[140px] h-[140px] flex items-center justify-center border-2 border-brand-orange/40">
                            <img
                              src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=upi://pay?pa=8333089165@ybl%26pn=CraveMaster%2520Cloud%2520Kitchen%26cu=INR"
                              alt="Scan to Pay CraveMaster"
                              className="w-full h-full"
                              loading="lazy"
                            />
                          </div>
                          <p className="text-[10px] text-brand-yellow font-bold uppercase tracking-wider">
                            UPI ID: 8333089165@ybl
                          </p>
                        </div>
                      )}
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Footer Summary & Action */}
            {cart.length > 0 && (
              <div className="border-t border-white/5 bg-brand-black p-6 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm text-brand-silver">
                    <span>Subtotal</span>
                    <span>₹{totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm text-brand-silver">
                    <span>Delivery Charge</span>
                    <span className="text-brand-yellow font-bold">FREE (3-5 KM)</span>
                  </div>
                  <div className="border-t border-white/5 my-2 pt-2 flex justify-between text-base font-black text-brand-light">
                    <span>Total Amount</span>
                    <span className="text-brand-orange">₹{totalPrice}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 bg-brand-orange hover:bg-brand-orange/95 text-brand-black font-black uppercase text-sm rounded-2xl flex items-center justify-center space-x-2 transition-all hover:scale-[1.01] cursor-pointer shadow-lg orange-glow"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.556 0 10.064-4.513 10.068-10.075.002-2.693-1.04-5.223-2.928-7.113-1.889-1.888-4.399-2.928-7.093-2.929-5.57 0-10.08 4.516-10.084 10.074-.002 1.83.473 3.61 1.378 5.17l-.986 3.604 3.712-.976zm11.026-6.196c-.292-.145-1.728-.853-1.996-.952-.269-.099-.465-.148-.661.147-.197.295-.76.953-.93 1.149-.17.197-.341.221-.633.076-.29-.145-1.229-.453-2.34-1.444-.863-.77-1.447-1.72-1.616-2.012-.17-.293-.018-.452.128-.596.13-.13.291-.341.436-.51.146-.172.196-.294.293-.49.097-.197.049-.369-.024-.516-.073-.147-.661-1.592-.905-2.178-.239-.575-.48-.497-.66-.506-.17-.008-.367-.01-.564-.01-.196 0-.517.073-.787.369-.27.295-1.028 1.005-1.028 2.451 0 1.446 1.052 2.84 1.199 3.037.147.196 2.071 3.163 5.019 4.437.701.303 1.248.485 1.675.62.705.224 1.346.193 1.853.117.564-.085 1.728-.707 1.974-1.39.247-.683.247-1.27.172-1.39-.074-.118-.27-.19-.562-.338z" />
                    </svg>
                    <span>Confirm Order on WhatsApp</span>
                  </button>
                  <p className="text-[10px] text-center text-brand-silver/50 mt-3">
                    Clicking will open WhatsApp to submit your cart items directly to 8333089165. <br />
                    *Free delivery within 3-5 KM; standard charges apply beyond 5 KM.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
