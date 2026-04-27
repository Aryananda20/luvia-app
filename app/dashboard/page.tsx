"use client";
import React from 'react';
import { 
  Bell, ShoppingCart, Droplet, Activity, Settings, 
  Home, ShoppingBag, User, Bot, Clock, Hexagon, Diamond, Menu 
} from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  return (
    // Changed to absolute positioning context to ensure it fits perfectly inside your mobile wrapper
    <div className="flex flex-col h-full w-full bg-[#fdfdfd] relative animate-in fade-in duration-300 overflow-hidden">
      
      {/* Top Header - Exact pale yellow */}
      <div className="bg-[#fefce8] px-6 pt-12 pb-6 flex justify-between items-center shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#32533b] rounded-full flex items-center justify-center font-bold text-lg text-white">
            L
          </div>
          <div className="flex flex-col">
            <h1 className="font-bold text-gray-900 text-[17px] leading-tight">Dashboard</h1>
            <p className="text-[11px] text-gray-800 font-medium mt-0.5">Health Score: 68/100</p>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <Menu className="text-gray-900 cursor-pointer" size={24} strokeWidth={2.5} />
          <Bell className="text-gray-900 cursor-pointer" size={24} strokeWidth={2.5} />
          <ShoppingCart className="text-gray-900 cursor-pointer" size={24} strokeWidth={2.5} />
        </div>
      </div>

      {/* Scrollable Main Content */}
      <div className="flex-1 overflow-y-auto px-5 pt-6 pb-[100px] relative z-10 scrollbar-hide">
        
        {/* Main Score Card */}
        <div className="bg-white rounded-[2rem] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100/60 flex flex-col items-center mb-5">
          <h2 className="text-gray-900 font-semibold text-[17px] mb-6">Soil Health Score</h2>
          
          {/* Corrected Circular Progress with 3D-like Gradient Track */}
          <div className="relative w-[190px] h-[190px] mb-6 flex items-center justify-center">
            <svg className="w-full h-full drop-shadow-sm" viewBox="0 0 100 100">
              <defs>
                {/* Custom gradient matching the target image's light-to-dark green track */}
                <linearGradient id="ringGradient" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#eaf5ef" />    {/* Very pale green at top right */}
                  <stop offset="100%" stopColor="#96cca9" />  {/* Darker green at bottom left */}
                </linearGradient>
              </defs>
              
              {/* Soft Gradient Background Track */}
              <circle 
                cx="50" cy="50" r="38" 
                stroke="url(#ringGradient)" strokeWidth="15" fill="none" 
              />
              
              {/* Solid Yellow Arc (Bottom Right Cap) */}
              <circle 
                cx="50" cy="50" r="38" 
                stroke="#facc15" strokeWidth="15" fill="none" 
                strokeDasharray="238.76" strokeDashoffset="175" strokeLinecap="round"
                transform="rotate(55 50 50)" 
              />
            </svg>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[48px] font-normal text-gray-900 tracking-tight leading-none mb-1">68</span>
              <span className="text-[15px] text-gray-900 font-medium">Good</span>
            </div>
          </div>
          
          <p className="text-[13px] text-gray-700 font-medium">Last synced: Just now</p>
        </div>

        {/* 2-Column Grid for Nitrate & Phosphate - Corrected Horizontal Layout */}
        <div className="grid grid-cols-2 gap-4 mb-5">
          <div className="bg-white rounded-[1.5rem] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100/60 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-[42px] h-[42px] bg-[#fde68a] rounded-[14px] flex items-center justify-center shrink-0">
                <Droplet size={20} className="text-gray-900" strokeWidth={2} />
              </div>
              <span className="text-[13px] text-gray-800 font-medium leading-[1.1]">Nitrate<br/>(N)</span>
            </div>
            <div className="text-[34px] font-bold text-gray-900 leading-none mb-3">18</div>
            <div>
              <span className="bg-[#1c4028] text-white text-[11px] font-medium px-4 py-[6px] rounded-full inline-block">
                Low
              </span>
            </div>
          </div>

          <div className="bg-white rounded-[1.5rem] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100/60 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-[42px] h-[42px] bg-[#fde68a] rounded-[14px] flex items-center justify-center shrink-0">
                <Activity size={20} className="text-gray-900" strokeWidth={2} />
              </div>
              <span className="text-[13px] text-gray-800 font-medium leading-[1.1]">Phosphate<br/>(P)</span>
            </div>
            <div className="text-[34px] font-bold text-gray-900 leading-none mb-3">28</div>
            <div>
              <span className="bg-[#1c4028] text-white text-[11px] font-medium px-4 py-[6px] rounded-full inline-block">
                Needs boost
              </span>
            </div>
          </div>
        </div>

        {/* List Cards */}
        <div className="flex flex-col gap-3">
          <div className="bg-white rounded-[1.25rem] p-[18px] shadow-[0_2px_15px_rgba(0,0,0,0.02)] border border-gray-100/60 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-[46px] h-[46px] bg-[#fde68a] rounded-2xl flex items-center justify-center shrink-0">
                <Droplet size={22} className="text-gray-900 fill-current" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-gray-900 font-bold text-[15px]">Nitrogen (N)</h3>
                <p className="text-[12px] text-gray-600 font-medium mt-0.5">Good levels</p>
              </div>
            </div>
            <span className="text-[22px] font-bold text-gray-900">82%</span>
          </div>

          <div className="bg-white rounded-[1.25rem] p-[18px] shadow-[0_2px_15px_rgba(0,0,0,0.02)] border border-gray-100/60 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-[46px] h-[46px] bg-[#fde68a] rounded-2xl flex items-center justify-center shrink-0">
                <Hexagon size={22} className="text-gray-900" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <h3 className="text-gray-900 font-bold text-[15px]">Phosphorus (P)</h3>
                <p className="text-[12px] text-gray-600 font-medium mt-0.5">Needs attention</p>
              </div>
            </div>
            <span className="text-[22px] font-bold text-gray-900">58%</span>
          </div>

          <div className="bg-white rounded-[1.25rem] p-[18px] shadow-[0_2px_15px_rgba(0,0,0,0.02)] border border-gray-100/60 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-[46px] h-[46px] bg-[#fde68a] rounded-2xl flex items-center justify-center shrink-0">
                <Diamond size={22} className="text-gray-900 fill-current" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-gray-900 font-bold text-[15px]">Potassium (K)</h3>
                <p className="text-[12px] text-gray-600 font-medium mt-0.5">Excellent</p>
              </div>
            </div>
            <span className="text-[22px] font-bold text-gray-900">91%</span>
          </div>
        </div>
      </div>

      {/* Floating Bot Button - Positioned absolutely so it won't break your app wrapper */}
      <Link href="/chatbot" className="absolute bottom-[88px] right-5 w-[64px] h-[64px] bg-[#1c4028] rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(28,64,40,0.3)] hover:scale-105 transition-transform z-50">
        <Bot size={30} className="text-white" />
        <div className="absolute top-0 right-0 bg-[#6b7280] rounded-full w-[20px] h-[20px] flex items-center justify-center border-2 border-white translate-x-[10%] -translate-y-[10%]">
          <Clock size={10} className="text-white" />
        </div>
      </Link>

      {/* Fixed Bottom Navigation */}
      <div className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-100 px-6 py-4 pb-6 flex justify-between items-center shadow-[0_-10px_40px_rgba(0,0,0,0.04)] z-40">
        <Link href="/dashboard" className="flex flex-col items-center bg-[#1c4028] text-white px-[22px] py-[10px] rounded-[16px]">
          <Home size={22} strokeWidth={2.5} />
          <span className="text-[11px] mt-1 font-semibold">Home</span>
        </Link>
        
        <Link href="/shop" className="flex flex-col items-center text-gray-800 hover:opacity-70 px-3">
          <ShoppingBag size={22} strokeWidth={2} />
          <span className="text-[11px] mt-1 font-medium">Shop</span>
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