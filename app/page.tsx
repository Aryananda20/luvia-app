"use client";
import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const [isSplash, setIsSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isSplash) {
    return (
      <div className="flex-1 bg-[#1c4028] flex flex-col items-center justify-center h-[100dvh] w-full relative">
        <Image 
          src="/logo.png" 
          alt="Luvia Logo" 
          width={100} 
          height={100}
          className="object-contain brightness-0 invert"
          priority
        />
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white flex flex-col h-[100dvh] w-full animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex justify-between items-center p-6 pb-2">
        {/* Adjusted Logo Container: Increased to 48px (w-12) and logo to 40px */}
        <div className="flex items-center justify-center w-12 h-12">
          <Image 
            src="/logo2.png" 
            alt="Luvia Icon" 
            width={40} 
            height={40} 
            className="object-contain brightness-0" 
          />
        </div>
        <Link href="/signup" className="text-sm text-gray-500 hover:text-gray-800 font-medium">skip</Link>
      </div>
      
      {/* Content */}
      <div className="flex-1 px-8 pt-4 flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 tracking-tight leading-tight">AI-driven<br/>Agriculture<br/>Innovation</h2>
        
        {/* Farming Image Container */}
        <div className="w-full h-48 bg-green-900 rounded-2xl mb-8 overflow-hidden relative shadow-lg">
          <Image 
            src="/farming.jpg" 
            alt="Farming scene" 
            fill 
            className="object-cover opacity-85" 
          />
          <div className="absolute inset-0 bg-[#2b4c34] opacity-25"></div>
        </div>
          
        <p className="text-sm text-gray-500 mb-12 max-w-sm leading-relaxed">An AI-powered farming assistant that analyzes soil health, recommends crops and fertilizers, and enables easy fertilizer delivery—all in one simple app.</p>
        
        {/* Next Button */}
        <Link 
          href="/signup"
          className="w-14 h-14 bg-[#d4e05b] rounded-full flex items-center justify-center shadow-lg hover:bg-[#c4d04b] transition-all duration-300 mt-auto mb-12"
        >
          <ArrowRight size={26} className="text-[#2b4c34]" strokeWidth={2.5} />
        </Link>
      </div>
    </div>
  );
}