"use client";
import React, { useState } from 'react';
import { 
  ChevronLeft, Bell, ShoppingCart, Heart, CheckCircle2, 
  Minus, Plus, ShoppingBag, Leaf, Zap, Droplet, Star, 
  FlaskConical, ShieldCheck, ShoppingBag as PackageIcon, Recycle 
} from 'lucide-react';
import Link from 'next/link';

export default function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    setToastMessage(`Added ${quantity} item(s) to your cart!`);
    
    // Hide the toast after 3 seconds
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  return (
    <div className="flex flex-col h-full min-h-screen w-full bg-white animate-in fade-in duration-500 relative">
      
      {/* Toast Notification Pop-up */}
      {toastMessage && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-[#1c4028] text-white px-5 py-3 rounded-full text-sm font-bold shadow-2xl z-50 flex items-center gap-2 animate-in slide-in-from-top-4 fade-in duration-300">
          <CheckCircle2 size={18} className="text-[#e6db65]" />
          {toastMessage}
        </div>
      )}

      {/* Header - Pale yellow bg with back button and cart */}
      <div className="bg-[#fcf8e3] px-6 pt-12 pb-5 flex justify-between items-center shrink-0">
        <Link href="/shop" className="w-10 h-10 bg-[#e6db65] rounded-full flex items-center justify-center cursor-pointer shadow-sm hover:bg-[#d9ce5b] transition">
          <ChevronLeft className="text-[#1c4028]" size={24} />
        </Link>
        <h1 className="font-bold text-[#1c4028] text-xl">Product</h1>
        <div className="flex items-center gap-4">
          <div className="relative cursor-pointer">
            <Bell className="text-gray-900" size={24} />
            <span className="absolute -top-1 -right-1.5 bg-[#961e1e] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-[2.5px] border-[#fcf8e3]">2</span>
          </div>
          <Link href="/cart" className="cursor-pointer hover:opacity-70 transition">
            <ShoppingCart className="text-gray-900" size={24} />
          </Link>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 pt-6 pb-12">
        
       {/* Main Product Image Container */}
       <div className="relative w-full h-[280px] bg-gray-100 rounded-3xl mb-2 shadow-sm overflow-hidden flex items-center justify-center">
           
           {/* YOUR IMAGE GOES HERE */}
           <img 
             src="https://plus.unsplash.com/premium_photo-1748176934852-4d821806df14?q=80&w=1170&auto=format&fit=crop" 
             alt="Premium Urea Fertilizer" 
             className="absolute inset-0 w-full h-full object-cover"
           />
           
         
           {/* Organic Badge */}
           <div className="absolute top-4 left-4 bg-[#e6db65] text-[#1c4028] text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
             Organic
           </div>

           {/* Heart / Favorite Button */}
           <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition">
             <Heart size={20} className="text-gray-900" />
           </button>
        </div>

        {/* In Stock Status */}
        <div className="flex justify-end items-center gap-1.5 mb-2">
          <CheckCircle2 size={14} className="text-[#1c4028] fill-[#1c4028] text-white" />
          <span className="text-[#1c4028] text-xs font-extrabold">In Stock</span>
        </div>

        {/* Title and Quantity Row */}
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-[22px] font-extrabold text-[#1c4028] leading-tight w-2/3">
            Premium Urea<br />Fertilizer
          </h2>
          
          {/* Quantity Selector */}
          <div className="flex items-center gap-3">
            <button 
              onClick={decreaseQuantity}
              className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center bg-white text-gray-600 hover:bg-gray-50 transition active:scale-95"
            >
              <Minus size={14} />
            </button>
            <span className="font-bold text-gray-900 text-sm">{quantity}</span>
            <button 
              onClick={increaseQuantity}
              className="w-7 h-7 rounded-full flex items-center justify-center bg-[#3b6631] text-white hover:bg-[#2b4c34] transition shadow-sm active:scale-95"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Price Row */}
        <div className="flex items-end gap-2 mb-6">
          <span className="text-3xl font-extrabold text-[#852915]">$129.99</span>
          <span className="text-sm text-gray-400 line-through mb-1 font-medium">$32.00</span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-6">
          <button 
            onClick={handleAddToCart}
            className="flex-1 border-2 border-[#1c4028] text-[#1c4028] py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition active:scale-95"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
          <button className="flex-1 bg-[#1c4028] text-white py-3.5 rounded-2xl font-bold hover:bg-[#142e1d] transition shadow-md active:scale-95">
            Buy Now
          </button>
        </div>

        {/* Feature Badges (Pills) */}
        <div className="flex justify-between gap-2 mb-6">
          <div className="flex-1 bg-[#f4f7f4] rounded-2xl py-2 px-1 flex flex-col items-center justify-center text-center gap-1">
            <Leaf size={14} className="text-[#1c4028]" />
            <span className="text-[10px] font-bold text-[#1c4028] leading-tight">100%<br/>Natural</span>
          </div>
          <div className="flex-1 bg-[#f4f7f4] rounded-2xl py-2 px-1 flex flex-col items-center justify-center text-center gap-1">
            <Zap size={14} className="text-[#1c4028]" />
            <span className="text-[10px] font-bold text-[#1c4028] leading-tight">Fast<br/>Acting</span>
          </div>
          <div className="flex-1 bg-[#f4f7f4] rounded-2xl py-2 px-1 flex flex-col items-center justify-center text-center gap-1">
            <Droplet size={14} className="text-[#1c4028]" />
            <span className="text-[10px] font-bold text-[#1c4028] leading-tight">Water<br/>Soluble</span>
          </div>
        </div>

        {/* Reviews */}
        <div className="flex items-center gap-1 mb-4">
          <div className="flex">
            {[1, 2, 3, 4].map(i => <Star key={i} size={14} className="text-[#d9ce5b] fill-[#d9ce5b]" />)}
            <Star size={14} className="text-[#d9ce5b]" /> 
          </div>
          <span className="text-xs font-extrabold text-[#1c4028] ml-1">4.8</span>
          <span className="text-[11px] text-gray-400 font-medium ml-1">(214 reviews)</span>
        </div>

        {/* Description */}
        <div className="text-sm text-gray-600 leading-relaxed mb-8">
          Luvia's <span className="font-bold text-[#1c4028]">Organic Bloom Booster</span> is expertly formulated to supercharge flowering and fruiting in all plant varieties. Rich in phosphorus, potassium, and trace minerals, it supports stronger root development and vibrant blooms. Safe for vegetables, ornamentals, and indoor plants. Ideal for use during the active growing season — simply dissolve in water and apply every 2 weeks for best results.
        </div>

        {/* Specifications Grid */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          
          <div className="bg-[#f9faf9] rounded-2xl p-3 flex items-center gap-3 border border-gray-100">
            <div className="w-10 h-10 bg-[#1c4028] rounded-xl flex items-center justify-center text-white shrink-0">
              <FlaskConical size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-[#1c4028]">NPK Balanced</span>
              <span className="text-[9px] text-gray-500">5-10-5 formula</span>
            </div>
          </div>

          <div className="bg-[#f9faf9] rounded-2xl p-3 flex items-center gap-3 border border-gray-100">
            <div className="w-10 h-10 bg-[#1c4028] rounded-xl flex items-center justify-center text-white shrink-0">
              <ShieldCheck size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-[#1c4028]">Pet Safe</span>
              <span className="text-[9px] text-gray-500">Non-toxic blend</span>
            </div>
          </div>

          <div className="bg-[#f9faf9] rounded-2xl p-3 flex items-center gap-3 border border-gray-100">
            <div className="w-10 h-10 bg-[#1c4028] rounded-xl flex items-center justify-center text-white shrink-0">
              <PackageIcon size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-[#1c4028]">1 kg Pack</span>
              <span className="text-[9px] text-gray-500">~40 applications</span>
            </div>
          </div>

          <div className="bg-[#f9faf9] rounded-2xl p-3 flex items-center gap-3 border border-gray-100">
            <div className="w-10 h-10 bg-[#1c4028] rounded-xl flex items-center justify-center text-white shrink-0">
              <Recycle size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-[#1c4028]">Eco Packed</span>
              <span className="text-[9px] text-gray-500">Recyclable bag</span>
            </div>
          </div>

        </div>

        {/* How to Use Section */}
        <div>
          <h3 className="font-extrabold text-[#1c4028] text-lg mb-4">How to Use</h3>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="w-7 h-7 bg-[#e6db65] rounded-full flex items-center justify-center text-[#1c4028] font-bold text-xs shrink-0 shadow-sm">1</div>
              <span className="text-sm text-gray-600">Dilute <strong className="text-gray-800">1</strong> scoop (25g) in 5L of water</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-7 h-7 bg-[#e6db65] rounded-full flex items-center justify-center text-[#1c4028] font-bold text-xs shrink-0 shadow-sm">2</div>
              <span className="text-sm text-gray-600">Apply directly to soil around the base</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-7 h-7 bg-[#e6db65] rounded-full flex items-center justify-center text-[#1c4028] font-bold text-xs shrink-0 shadow-sm">3</div>
              <span className="text-sm text-gray-600">Repeat every 2 weeks during blooming season</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}