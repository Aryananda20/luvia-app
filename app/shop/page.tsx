"use client";
import React, { useState } from 'react';
import { 
  ChevronLeft, Bell, ShoppingCart, Search, Star, 
  Home, ShoppingBag, User, Settings, CheckCircle2 
} from 'lucide-react';
import Link from 'next/link';

export default function Shop() {
  // State for our Toast Notification when "Add" is clicked
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Mock data based exactly on your screenshot
  const products = [
    {
      id: 1,
      name: "Premium Urea Fertilizer",
      desc: "High-nitrogen formula (46-0-0) for rapid growth and...",
      rating: 4.8,
      reviews: 342,
      price: "$129.99",
      image: "https://plus.unsplash.com/premium_photo-1748176934852-4d821806df14?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recommended: true
    },
    {
      id: 2,
      name: "Triple Super Phosphate",
      desc: "Concentrated phosphorus formula for strong roots...",
      rating: 4.9,
      reviews: 198,
      price: "$89.99",
      image: "https://plus.unsplash.com/premium_photo-1664297253102-23bf6a15fea7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recommended: true
    },
    {
      id: 3,
      name: "Luvia Soil Tester",
      desc: "High-nitrogen formula (46-0-0) for rapid growth and...",
      rating: 4.8,
      reviews: 342,
      price: "$150.99",
      image: "/images/soiltester.jpg",
      recommended: false
    },
    {
      id: 4,
      name: "StrongSuper Phosphate",
      desc: "Concentrated phosphorus formula for strong roots...",
      rating: 4.6,
      reviews: 182,
      price: "$149.99",
      image: "https://images.unsplash.com/photo-1626032751364-13868589f0b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fGZlcnRpbGl6ZXIlMjBwYWNrYWdlfGVufDB8fDB8fHww",
      recommended: true
    }
  ];

  // Function to handle the add to cart click
  const handleAddToCart = (productName: string) => {
    setToastMessage(`Added ${productName} to cart!`);
    
    // Hide the toast after 3 seconds
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#fdfdfd] relative animate-in fade-in duration-300 overflow-hidden">
      
      {/* Toast Notification Pop-up */}
      {toastMessage && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-[#1c4028] text-white px-5 py-3 rounded-full text-sm font-bold shadow-2xl z-50 flex items-center gap-2 animate-in slide-in-from-top-4 fade-in duration-300 whitespace-nowrap">
          <CheckCircle2 size={18} className="text-green-400" />
          {toastMessage}
        </div>
      )}

      {/* Top Header */}
      <div className="bg-[#fefce8] px-6 pt-12 pb-6 flex justify-between items-center shrink-0 z-20">
        <Link href="/dashboard" className="w-10 h-10 bg-[#fde68a] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#fcd34d] transition-colors">
          <ChevronLeft className="text-gray-900" size={24} strokeWidth={2.5} />
        </Link>
        <h1 className="font-bold text-[#1c4028] text-xl">Shop</h1>
        <div className="flex gap-4 items-center relative">
          <div className="relative cursor-pointer">
            <Bell className="text-gray-900" size={24} strokeWidth={2.5} />
            <div className="absolute -top-1.5 -right-1.5 bg-[#991b1b] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              2
            </div>
          </div>
          
          {/* Cart Icon wrapped in Link to make it functional */}
          <Link href="/cart" className="cursor-pointer hover:opacity-70 transition-opacity">
            <ShoppingCart className="text-gray-900" size={24} strokeWidth={2.5} />
          </Link>
        </div>
      </div>

      {/* Scrollable Main Content */}
      <div className="flex-1 overflow-y-auto px-5 pt-6 pb-[100px] relative z-10 scrollbar-hide">
        
        {/* Banner 1 */}
        <div className="bg-[#447a32] rounded-[16px] p-5 mb-4 shadow-sm">
          <h2 className="text-white font-bold text-[17px] mb-1">Fertilizer Store</h2>
          <p className="text-white/90 text-[13px]">Premium products tailored to your soil needs</p>
        </div>

        {/* Banner 2 */}
        <div className="bg-[#447a32] rounded-[16px] p-5 mb-6 shadow-sm flex items-center gap-4">
          <div className="w-4 h-4 bg-[#b91c1c] rounded-full shrink-0"></div>
          <div className="flex flex-col">
            <h2 className="text-white font-bold text-[15px]">Personalized Recommendations</h2>
            <p className="text-white/90 text-[12px]">3 products matched to your soil data</p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-3 mb-5">
          <button className="bg-[#1c4028] text-white text-[13px] font-medium px-5 py-2.5 rounded-[12px]">
            All Products
          </button>
          <button className="bg-[#1c4028] text-white text-[13px] font-medium px-5 py-2.5 rounded-[12px] flex items-center gap-2">
            Recommended
            <span className="bg-white text-[#1c4028] text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
              3
            </span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full bg-white border border-gray-300 rounded-[12px] py-3 pl-11 pr-4 text-[14px] text-gray-800 focus:outline-none focus:border-[#1c4028]"
          />
        </div>

        {/* Product List */}
        <div className="flex flex-col gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-[16px] p-4 shadow-[0_4px_15px_rgba(0,0,0,0.04)] border border-gray-100 flex gap-4">
              
              {/* Product Image wrapped in Link */}
              <Link href="/product-details" className="w-[100px] h-[100px] shrink-0 rounded-[12px] overflow-hidden bg-gray-100 block cursor-pointer">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </Link>

              {/* Product Info */}
              <div className="flex flex-col flex-1 justify-between">
                
                {/* Title & Desc wrapped in Link */}
                <Link href="/product-details" className="block cursor-pointer group">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-gray-900 text-[15px] leading-tight group-hover:underline group-hover:text-[#1c4028] transition-colors">{product.name}</h3>
                    {product.recommended && (
                      <span className="bg-[#6b3123] text-white text-[9px] font-bold px-2 py-1 rounded-[6px] whitespace-nowrap shrink-0">
                        For Your Soil
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-500 leading-snug line-clamp-2 mb-2">
                    {product.desc}
                  </p>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Star className="fill-[#facc15] text-[#facc15]" size={12} />
                    <span className="text-[12px] font-bold text-gray-900">{product.rating}</span>
                    <span className="text-[12px] text-gray-400">({product.reviews})</span>
                  </div>
                </Link>

                {/* Price & Functional Add Button */}
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#1c4028] text-[18px]">{product.price}</span>
                  <button 
                    onClick={() => handleAddToCart(product.name)}
                    className="bg-[#1c4028] text-white text-[13px] font-medium px-4 py-1.5 rounded-[8px] flex items-center gap-1 hover:bg-[#2a5e3b] transition-colors active:scale-95"
                  >
                    <span>+</span> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fixed Bottom Navigation */}
      <div className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-100 px-6 py-4 pb-6 flex justify-between items-center shadow-[0_-10px_40px_rgba(0,0,0,0.04)] z-40">
        <Link href="/dashboard" className="flex flex-col items-center text-gray-800 hover:opacity-70 px-3">
          <Home size={22} strokeWidth={2} />
          <span className="text-[11px] mt-1 font-medium">Home</span>
        </Link>
        
        <Link href="/shop" className="flex flex-col items-center bg-[#1c4028] text-white px-[22px] py-[10px] rounded-[16px]">
          <ShoppingBag size={22} strokeWidth={2.5} />
          <span className="text-[11px] mt-1 font-semibold">Shop</span>
        </Link>

        <Link href="/profile" className="flex flex-col items-center text-gray-800 hover:opacity-70 px-3">
          <User size={22} strokeWidth={2} />
          <span className="text-[11px] mt-1 font-medium">Profile</span>
        </Link>

        <Link href="/settings" className="flex flex-col items-center text-gray-800 hover:opacity-70 px-3">
          <Settings size={22} strokeWidth={2} />
          <span className="text-[11px] mt-1 font-medium">Settings</span>
        </Link>
      </div>

    </div>
  );
}