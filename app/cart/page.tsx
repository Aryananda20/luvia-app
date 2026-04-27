"use client";
import React, { useState } from 'react';
import { 
  ChevronLeft, Bell, ShoppingCart, Trash2, Minus, Plus, 
  ArrowRight, Tag, ShieldCheck 
} from 'lucide-react';
import Link from 'next/link';

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Urea Fertilizer", size: "M", price: 129.00, quantity: 1, image: "https://plus.unsplash.com/premium_photo-1748176934852-4d821806df14?q=80&w=200&auto=format&fit=crop" },
    { id: 2, name: "Enrich Potash", size: "M", price: 89.00, quantity: 2, image: "https://plus.unsplash.com/premium_photo-1664297253102-23bf6a15fea7?q=80&w=200&auto=format&fit=crop" },
    { id: 3, name: "Organic Bloom Booster", size: "M", price: 59.00, quantity: 1, image: "https://images.unsplash.com/photo-1637500980709-6e65a6c2418a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fGZlcnRpbGl6ZXIlMjBwYWNrYWdlfGVufDB8fDB8fHww" }
  ]);

  const originalShipping = 9.99;
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = 0.00; 
  const total = subtotal - discount;

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(items => 
      items.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
        }
        return item;
      })
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  return (
    <div className="flex flex-col h-full min-h-screen w-full bg-white animate-in fade-in duration-500 relative">
      
      {/* Top Header - Updated with the specific yellow from your image */}
      <div className="bg-[#FDF5D2] px-6 pt-12 pb-5 flex justify-between items-center z-10 shrink-0">
        <Link href="/shop" className="w-10 h-10 bg-[#e4de5e] rounded-full flex items-center justify-center cursor-pointer shadow-sm hover:bg-[#d9ce5b] transition">
          <ChevronLeft className="text-[#1c4028]" size={24} />
        </Link>
        <h1 className="font-bold text-[#1c4028] text-xl">Cart</h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Bell className="text-gray-900" size={24} />
            {/* Adjusted border color to match the new header background */}
            <span className="absolute -top-1 -right-1.5 bg-[#961e1e] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-[2.5px] border-[#FDF5D2]">2</span>
          </div>
          <ShoppingCart className="text-gray-900" size={24} />
        </div>
      </div>

      {/* Scrollable Main Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 pt-6 pb-24 relative z-10 scrollbar-hide">
        
        {/* Items List */}
        <div className="flex flex-col gap-4 mb-6">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white rounded-[24px] p-3 flex gap-4 items-center shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-gray-100">
              
              <img src={item.image} alt={item.name} className="w-[85px] h-[85px] rounded-[18px] object-cover bg-gray-100" />

              <div className="flex-1 flex flex-col justify-between py-1 relative">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900 text-[15px] pr-2 leading-tight">{item.name}</h3>
                    <p className="text-[11px] text-gray-500 font-medium mt-1 inline-block bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">Size: {item.size}</p>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-600 transition p-1 shrink-0">
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <div className="flex justify-between items-center mt-3">
                  <span className="font-bold text-[#1c4028] text-lg">${item.price.toFixed(2)}</span>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center bg-white text-gray-600 hover:bg-gray-50 active:scale-95 transition"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-bold text-gray-900 text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 rounded-full flex items-center justify-center bg-[#1c4028] text-white hover:bg-[#2b4c34] active:scale-95 transition"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Promo Code Box */}
        <div className="bg-white rounded-[20px] p-4 mb-6 border-2 border-dashed border-gray-200 flex items-center gap-3">
          <Tag className="text-[#1c4028]" size={20} />
          <span className="text-[#1c4028] font-bold text-sm">Enter promo code</span>
        </div>

        {/* Order Summary Box */}
        <div className="bg-white rounded-[24px] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-gray-100 mb-20">
          <h2 className="font-bold text-gray-900 text-sm mb-4">Order Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span className="text-gray-900 font-medium">${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm items-center">
                <span className="text-gray-500">Shipping</span>
                <div className="flex items-center gap-2">
                    <span className="bg-green-100 text-green-700 text-[10px] font-bold px-1.5 py-0.5 rounded">FREE</span>
                    <span className="text-gray-400 font-medium text-sm line-through">${originalShipping.toFixed(2)}</span>
                </div>
            </div>
            <div className="flex justify-between text-sm pt-2 border-t border-gray-50"><span className="text-gray-500">Discount</span><span className="text-red-600 font-medium">-${discount.toFixed(2)}</span></div>
            <div className="flex justify-between pt-2"><span className="text-gray-900 font-bold">Total</span><span className="text-xl font-bold text-[#1c4028]">${total.toFixed(2)}</span></div>
          </div>
          <div className="mt-5 flex items-center justify-center gap-2 bg-[#f9f9f9] py-3 rounded-[12px] border border-gray-100">
            <ShieldCheck size={14} className="text-[#1c4028]" />
            <span className="text-[9px] text-[#1c4028] font-bold">Secure checkout powered by 256-bit SSL encryption</span>
          </div>
        </div>

      </div>

      {/* Fixed Bottom Action Bar */}
      <div className="absolute bottom-0 w-full bg-white px-6 py-4 pb-6 flex flex-col items-center gap-3 shadow-[0_-10px_20px_rgba(0,0,0,0.02)] shrink-0 z-20">
        <Link 
          href="/order-success" 
          className="w-full bg-[#1c4028] text-white px-8 py-4 rounded-[16px] font-bold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95 transition"
        >
          Proceed to Checkout <ArrowRight size={16} />
        </Link>
        <span className="text-[10px] text-gray-400 font-medium">Free returns within 30 days</span>
      </div>

    </div>
  );
}