"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Login() {
  return (
    <div className="flex-1 bg-[#1c4028] flex flex-col h-[100dvh] w-full relative overflow-hidden animate-in fade-in duration-500">
      
      {/* Top Background Image Area */}
      <div className="h-[45%] w-full relative bg-[#1c4028]">
        {/* Make sure your plant image is named 'plants.jpg' in the public folder */}
        <Image 
          src="/plants.jpg" 
          alt="Seedlings in soil" 
          fill
          className="object-cover opacity-90"
          priority
        />
      </div>

      {/* Bottom White Card */}
      <div className="absolute bottom-0 w-full h-[65%] bg-white rounded-t-[2.5rem] px-8 py-10 flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">Login</h1>
        
        {/* Form Fields */}
        <div className="flex flex-col gap-5 flex-1">
          <div>
            <label className="block text-sm text-gray-700 mb-2">Email</label>
            <input 
              type="email" 
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2b4c34] focus:ring-1 focus:ring-[#2b4c34] transition"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Password</label>
            <input 
              type="password" 
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2b4c34] focus:ring-1 focus:ring-[#2b4c34] transition"
            />
            <div className="flex justify-end mt-2">
              <span className="text-xs text-gray-600 hover:text-[#2b4c34] cursor-pointer">
                Forgot Password ?
              </span>
            </div>
          </div>

          {/* Login Button */}
          <Link 
            href="/dashboard"
            className="w-full bg-[#1c4028] text-white text-center font-medium rounded-xl py-4 mt-4 hover:bg-[#2b4c34] transition shadow-md"
          >
            Login
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-auto text-center pb-2">
          <span className="text-sm text-gray-600">
            Dont have an account ?{' '}
            <Link href="/signup" className="text-black font-bold hover:underline">
              Create one
            </Link>
          </span>
        </div>
      </div>
      
    </div>
  );
}