"use client";
import React, { useState } from 'react';
import { ChevronLeft, Bell, ShoppingCart, Home, ShoppingBag, User, Settings as SettingsIcon, BellRing, Smartphone, Cloud, Moon, Languages, LogOut, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Settings() {
  // State for toggles to make them interactive
  const [pushNotify, setPushNotify] = useState(true);
  const [sync, setSync] = useState(true);
  const [backup, setBackup] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="flex flex-col h-full w-full bg-[#f8f9fa] animate-in fade-in duration-500 relative">
      
      {/* Header - Pale yellow bg with back button and cart */}
      <div className="bg-[#fcf8e3] px-6 pt-12 pb-5 flex justify-between items-center z-10 shrink-0">
        <Link href="/dashboard" className="w-10 h-10 bg-[#e6db65] rounded-full flex items-center justify-center cursor-pointer shadow-sm hover:bg-[#d9ce5b] transition">
          <ChevronLeft className="text-[#1c4028]" size={24} />
        </Link>
        <h1 className="font-bold text-[#1c4028] text-xl">Settings</h1>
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
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 pt-6 pb-28">
        
        {/* Main Dark Green Settings Card */}
        <div className="bg-[#1c4028] rounded-[2.5rem] p-8 shadow-md mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Settings</h2>
          <p className="text-sm text-white/70">Manage your app preferences</p>
        </div>

        {/* Notifications Section */}
        <div className="mb-8">
          <h3 className="font-bold text-gray-900 text-base mb-4 ml-1">Notifications</h3>
          <div className="bg-white rounded-[2rem] p-2 shadow-sm border border-gray-100">
            
            {/* Push Notifications */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#3b6631] rounded-xl flex items-center justify-center text-white shrink-0">
                  <BellRing size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900">Push Notifications</span>
                  <span className="text-[10px] text-gray-500 font-medium">Receive alerts and updates</span>
                </div>
              </div>
              <button 
                onClick={() => setPushNotify(!pushNotify)}
                className={`w-12 h-6 rounded-full transition-colors relative ${pushNotify ? 'bg-[#1c4028]' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${pushNotify ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>

            {/* Soil Tester Sync */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#3b6631] rounded-xl flex items-center justify-center text-white shrink-0">
                  <Smartphone size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900">Soil Tester Sync</span>
                  <span className="text-[10px] text-gray-500 font-medium">Auto-sync when connected</span>
                </div>
              </div>
              <button 
                onClick={() => setSync(!sync)}
                className={`w-12 h-6 rounded-full transition-colors relative ${sync ? 'bg-[#1c4028]' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${sync ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>

            {/* Data Backup */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#3b6631] rounded-xl flex items-center justify-center text-white shrink-0">
                  <Cloud size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900">Data Backup</span>
                  <span className="text-[10px] text-gray-500 font-medium">Cloud backup enabled</span>
                </div>
              </div>
              <button 
                onClick={() => setBackup(!backup)}
                className={`w-12 h-6 rounded-full transition-colors relative ${backup ? 'bg-[#1c4028]' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${backup ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>

          </div>
        </div>

        {/* Preferences Section */}
        <div className="mb-8">
          <h3 className="font-bold text-gray-900 text-base mb-4 ml-1">Preferences</h3>
          <div className="bg-white rounded-[2rem] p-2 shadow-sm border border-gray-100">
            
            {/* Dark Mode */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#3b6631] rounded-xl flex items-center justify-center text-white shrink-0">
                  <Moon size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900">Dark Mode</span>
                  <span className="text-[10px] text-gray-500 font-medium">Change app appearance</span>
                </div>
              </div>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`w-14 h-7 rounded-full transition-colors relative ${darkMode ? 'bg-black' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${darkMode ? 'left-8' : 'left-1'}`}></div>
              </button>
            </div>

            {/* Language */}
            <Link href="#" className="flex items-center justify-between p-4 hover:bg-gray-50 transition rounded-[1.5rem]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#3b6631] rounded-xl flex items-center justify-center text-white shrink-0">
                  <Languages size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900">Language</span>
                  <span className="text-[10px] text-gray-500 font-medium">English (US)</span>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-300" />
            </Link>

          </div>
        </div>

        {/* Log Out Row */}
        <Link href="/login" className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 mb-6 hover:bg-red-50 transition active:scale-95 group">
          <div className="w-12 h-12 bg-[#3b6631] rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm">
            <LogOut size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-gray-900 group-hover:text-red-600">Log out</span>
            <span className="text-[10px] text-gray-500 font-medium">log your account out</span>
          </div>
        </Link>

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
        <Link href="/profile" className="flex flex-col items-center text-gray-600 hover:text-gray-900 px-4 transition">
          <User size={22} />
          <span className="text-[10px] mt-1 font-medium">Profile</span>
        </Link>
        <Link href="/settings" className="flex flex-col items-center bg-[#1c4028] text-white px-6 py-2 rounded-2xl shadow-md">
          <SettingsIcon size={22} />
          <span className="text-[10px] mt-1 font-medium">Settings</span>
        </Link>
      </div>

    </div>
  );
}