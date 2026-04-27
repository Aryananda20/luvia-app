"use client";
import React from 'react';
import { 
  Home, ShoppingBag, User, Settings as SettingsIcon, 
  Package, Check, Settings, Truck, MapPin 
} from 'lucide-react';
import Link from 'next/link';

export default function OrderConfirmation() {
  return (
    <div className="flex flex-col h-full min-h-screen w-full bg-white animate-in fade-in duration-500">
      
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 pt-12 pb-28">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-[28px] font-extrabold text-gray-900 mb-2">Order Confirmed!</h1>
          <p className="text-[14px] text-gray-600 leading-relaxed px-4">
            Thank you for your purchase. We'll keep you updated.
          </p>
        </div>

        {/* Processing Status Card */}
        <div className="bg-[#f9faf9] rounded-3xl p-5 flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-[#3b6631] rounded-full flex items-center justify-center text-white shrink-0 shadow-sm">
            <Package size={22} className="text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-[14px] font-bold text-gray-900 leading-tight mb-0.5">
              Your order #12345 is being processed
            </span>
            <span className="text-[13px] text-gray-500">
              Estimated delivery: <span className="font-bold text-gray-900">3–5 business days</span>
            </span>
          </div>
        </div>

        {/* Order Tracking Container */}
        <div className="border border-gray-200 rounded-[2rem] p-6 mb-6">
          <h2 className="text-[17px] font-bold text-gray-900 mb-6">Order Tracking</h2>
          
          <div className="flex flex-col gap-6 relative">
            {/* Timeline Line */}
            <div className="absolute left-[19px] top-4 bottom-8 w-[2px] bg-gray-100 z-0"></div>

            {/* Step 1: Placed */}
            <div className="flex items-start gap-4 z-10">
              <div className="w-10 h-10 bg-[#3b6631] rounded-full flex items-center justify-center text-white shrink-0 outline outline-[6px] outline-white">
                <Check size={18} />
              </div>
              <div className="flex flex-col pt-1">
                <span className="text-[14px] font-bold text-gray-900 leading-none mb-1">Order Placed</span>
                <span className="text-[11px] text-gray-500">June 14, 2025 · 10:32 AM</span>
              </div>
            </div>

            {/* Step 2: Processing */}
            <div className="flex items-start gap-4 z-10">
              <div className="w-10 h-10 bg-[#3b6631] rounded-full flex items-center justify-center text-white shrink-0 outline outline-[6px] outline-white">
                <Settings size={18} />
              </div>
              <div className="flex flex-col pt-0.5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[14px] font-bold text-gray-900 leading-none">Processing</span>
                  <span className="bg-[#3b6631] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">In Progress</span>
                </div>
                <span className="text-[11px] text-gray-500">Your items are being prepared</span>
              </div>
            </div>

            {/* Step 3: Shipped */}
            <div className="flex items-start gap-4 z-10">
              <div className="w-10 h-10 bg-[#f8f9fa] border-2 border-gray-100 rounded-full flex items-center justify-center text-gray-400 shrink-0 outline outline-[6px] outline-white">
                <Truck size={18} />
              </div>
              <div className="flex flex-col pt-1">
                <span className="text-[14px] font-bold text-gray-400 leading-none mb-1">Shipped</span>
                <span className="text-[11px] text-gray-400">Awaiting dispatch</span>
              </div>
            </div>

            {/* Step 4: Delivered */}
            <div className="flex items-start gap-4 z-10">
              <div className="w-10 h-10 bg-[#f8f9fa] border-2 border-gray-100 rounded-full flex items-center justify-center text-gray-400 shrink-0 outline outline-[6px] outline-white">
                <Home size={18} />
              </div>
              <div className="flex flex-col pt-1">
                <span className="text-[14px] font-bold text-gray-400 leading-none mb-1">Delivered</span>
                <span className="text-[11px] text-gray-400">Estimated Jun 19, 2025</span>
              </div>
            </div>
          </div>
        </div>

        {/* Address Container */}
        <div className="border border-gray-200 rounded-[2rem] p-6">
          <h2 className="text-[17px] font-bold text-gray-900 mb-4">Address</h2>
          <div className="flex items-start gap-3 p-3">
            <MapPin size={20} className="text-gray-400 mt-0.5 shrink-0" />
            <div className="flex flex-col">
              <span className="text-[11px] text-gray-500 mb-0.5">Delivering to</span>
              <span className="text-[14px] font-bold text-gray-900 leading-snug">
                123 Main Street, New York, NY 10001
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-100 px-6 py-4 pb-6 flex justify-between items-center z-20">
        <Link href="/dashboard" className="flex flex-col items-center text-gray-400 hover:text-gray-900 transition">
          <Home size={22} />
          <span className="text-[10px] mt-1 font-medium">Home</span>
        </Link>
        <Link href="/shop" className="flex flex-col items-center text-gray-400 hover:text-gray-900 transition">
          <ShoppingBag size={22} />
          <span className="text-[10px] mt-1 font-medium">Shop</span>
        </Link>
        <Link href="/profile" className="flex flex-col items-center text-gray-400 hover:text-gray-900 transition">
          <User size={22} />
          <span className="text-[10px] mt-1 font-medium">Profile</span>
        </Link>
        <Link href="/settings" className="flex flex-col items-center text-gray-400 hover:text-gray-900 transition">
          <SettingsIcon size={22} />
          <span className="text-[10px] mt-1 font-medium">Settings</span>
        </Link>
      </div>
    </div>
  );
}