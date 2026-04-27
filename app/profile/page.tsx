"use client";
import React from 'react';
import { ChevronLeft, Bell, ShoppingCart, Home, ShoppingBag, User, Settings as SettingsIcon, Pencil, Leaf, Package, Award, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Profile() {
  return (
    <div className="flex flex-col h-full w-full bg-[#f8f9fa] animate-in fade-in duration-500 relative">
      
      {/* Header - Styled exactly like the image with pale yellow bg */}
      <div className="bg-[#fcf8e3] px-6 pt-12 pb-5 flex justify-between items-center z-10 shrink-0">
        <Link href="/dashboard" className="w-10 h-10 bg-[#e6db65] rounded-full flex items-center justify-center cursor-pointer shadow-sm hover:bg-[#d9ce5b] transition">
          <ChevronLeft className="text-[#1c4028]" size={24} />
        </Link>
        <h1 className="font-bold text-[#1c4028] text-xl">Profile</h1>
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

      {/* Scrollable Main Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 pt-6 pb-28">
        
        {/* Main Dark Green Profile Card */}
        <div className="bg-[#1c4028] rounded-[2.5rem] p-8 shadow-md flex flex-col items-center mb-6 text-center relative">
          
          {/* Edit Icon */}
          <div className="absolute top-6 right-6 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/20 transition">
             <Pencil size={14} className="text-white" />
          </div>

          {/* User Avatar */}
          <div className="w-24 h-24 bg-[#427636] rounded-3xl flex items-center justify-center font-bold text-4xl text-white mb-4 shadow-sm">
            A
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-1">Alex Morgan</h2>
          <p className="text-sm text-white/80">alex.morgan@example.com</p>
        </div>

        {/* 3-Column Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          
          {/* Soil Tests */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col items-center justify-center py-6">
            <div className="w-10 h-10 bg-[#3b6631] rounded-full flex items-center justify-center text-white mb-3">
              <Leaf size={18} />
            </div>
            <span className="text-xl font-extrabold text-gray-900 mb-1">47</span>
            <span className="text-[9px] font-bold text-gray-500 tracking-wider">SOIL TESTS</span>
          </div>

          {/* Orders */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col items-center justify-center py-6">
            <div className="w-10 h-10 bg-[#3b6631] rounded-full flex items-center justify-center text-white mb-3">
              <Package size={18} />
            </div>
            <span className="text-xl font-extrabold text-gray-900 mb-1">12</span>
            <span className="text-[9px] font-bold text-gray-500 tracking-wider">ORDERS</span>
          </div>

          {/* Avg Score */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col items-center justify-center py-6">
            <div className="w-10 h-10 bg-[#3b6631] rounded-full flex items-center justify-center text-white mb-3">
              <Award size={18} />
            </div>
            <span className="text-xl font-extrabold text-gray-900 mb-1">73</span>
            <span className="text-[9px] font-bold text-gray-500 tracking-wider">AVG SCORE</span>
          </div>

        </div>

        {/* Personal Information Section */}
        <div className="mb-4">
          <h3 className="font-bold text-gray-900 text-base mb-4 ml-1">Personal Information</h3>
          
          <div className="flex flex-col gap-3">
            {/* Full Name Card */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#3b6631] rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm">
                <User size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 font-medium mb-0.5">Full Name</span>
                <span className="text-sm font-bold text-gray-900">Alex Morgan</span>
              </div>
            </div>

            {/* Email Address Card */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#3b6631] rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm">
                <Mail size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 font-medium mb-0.5">Email Address</span>
                <span className="text-sm font-bold text-gray-900">alex.morgan@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Fixed Bottom Navigation */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 px-6 py-4 pb-6 flex justify-between items-center shadow-[0_-10px_20px_rgba(0,0,0,0.03)] z-20">
        <Link href="/dashboard" className="flex flex-col items-center text-gray-600 hover:text-gray-900 px-4 transition">
          <Home size={22} />
          <span className="text-[10px] mt-1 font-medium">Home</span>
        </Link>
        
        <Link href="/shop" className="flex flex-col items-center text-gray-600 hover:text-gray-900 px-4 transition">
          <ShoppingBag size={22} />
          <span className="text-[10px] mt-1 font-medium">Shop</span>
        </Link>

        {/* Active Profile Tab */}
        <Link href="/profile" className="flex flex-col items-center bg-[#1c4028] text-white px-6 py-2 rounded-2xl shadow-md">
          <User size={22} />
          <span className="text-[10px] mt-1 font-medium">Profile</span>
        </Link>

        <Link href="/settings" className="flex flex-col items-center text-gray-600 hover:text-gray-900 px-4 transition">
          <SettingsIcon size={22} />
          <span className="text-[10px] mt-1 font-medium">Settings</span>
        </Link>
      </div>

    </div>
  );
}