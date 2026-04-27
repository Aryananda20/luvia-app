import React from 'react';
import Link from 'next/link';

export default function SignUp() {
  return (
    <div className="flex-1 bg-white flex flex-col h-full w-full relative animate-in slide-in-from-right duration-500">
      
      {/* Top Image Placeholder (Sprouts) */}
      <div className="h-56 bg-[#2b4c34] w-full relative overflow-hidden flex items-center justify-center">
        {/* In reality, you'd use the Next.js <Image> tag here */}
        <div className="absolute inset-0 bg-black/20 z-10"></div>
        <img src="/plants.jpg" alt="Sprouts" className="absolute inset-0 w-full h-full object-cover" />
      </div>

      {/* Main Form Container */}
      {/* The -mt-8 pulls this white box up over the green background, and rounded-t-3xl gives it the curved top */}
      <div className="flex-1 bg-white -mt-8 rounded-t-[2rem] p-8 flex flex-col z-20 shadow-[0_-8px_15px_-3px_rgba(0,0,0,0.1)]">
        
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">Sign Up</h2>
        
        <div className="space-y-5 flex-1">
          {/* Name Input */}
          <div>
            <label className="text-sm text-gray-600 ml-1 block mb-1">Name</label>
            <input 
              type="text" 
              className="w-full p-3.5 border border-gray-300 rounded-2xl outline-none focus:border-[#2b4c34] focus:ring-1 focus:ring-[#2b4c34] transition-all bg-gray-50/50" 
            />
          </div>
          
          {/* Email Input */}
          <div>
            <label className="text-sm text-gray-600 ml-1 block mb-1">Email</label>
            <input 
              type="email" 
              className="w-full p-3.5 border border-gray-300 rounded-2xl outline-none focus:border-[#2b4c34] focus:ring-1 focus:ring-[#2b4c34] transition-all bg-gray-50/50" 
            />
          </div>
          
          {/* Password Input */}
          <div>
            <label className="text-sm text-gray-600 ml-1 block mb-1">Password</label>
            <input 
              type="password" 
              className="w-full p-3.5 border border-gray-300 rounded-2xl outline-none focus:border-[#2b4c34] focus:ring-1 focus:ring-[#2b4c34] transition-all bg-gray-50/50" 
            />
          </div>
          
          {/* Checkbox */}
          <div className="flex items-center gap-3 pt-2 pl-1">
            <div className="relative flex items-center">
              <input 
                type="checkbox" 
                className="w-5 h-5 appearance-none border-2 border-gray-300 rounded-md checked:bg-[#2b4c34] checked:border-[#2b4c34] transition-colors cursor-pointer peer" 
                id="terms" 
              />
              {/* Custom checkmark icon that only shows when checked */}
              <svg className="absolute w-3.5 h-3.5 text-white left-[3px] top-[3px] pointer-events-none opacity-0 peer-checked:opacity-100" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer">I agree terms and Condition?</label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8">
          <Link 
            href="/dashboard"
            className="w-full bg-[#2b4c34] text-white py-4 rounded-2xl font-semibold flex justify-center items-center hover:bg-[#1f3825] active:scale-[0.98] transition-all shadow-lg shadow-green-900/20"
          >
            Sign Up
          </Link>
          
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account ?{' '}
            <Link href="/login" className="font-bold text-gray-800 hover:text-[#2b4c34] transition-colors">
              login
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}