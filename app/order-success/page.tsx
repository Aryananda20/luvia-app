"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DollarSign } from 'lucide-react';

export default function OrderSuccess() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  // Trigger animations on mount and handle the redirect
  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      router.push('/order-confirmation');
    }, 3500);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col h-full w-full bg-[#1c4028] items-center justify-center text-center px-8 relative overflow-hidden">
      
      {/* Custom Keyframes for the Pop-up effect */}
      <style>{`
        @keyframes popIn {
          0% { transform: scale(0.5); opacity: 0; }
          70% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0.6; }
          100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
        .animate-pop-in {
          opacity: 0;
          animation: popIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-confetti {
          animation: floatUp 2.5s ease-out forwards;
        }
      `}</style>

      {/* Decorative Confetti Shapes that float away */}
      <div className={`absolute top-20 left-10 w-4 h-8 bg-blue-400 rounded-full ${mounted ? 'animate-confetti' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}></div>
      <div className={`absolute top-40 right-12 w-3 h-3 bg-yellow-300 rounded-sm ${mounted ? 'animate-confetti' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}></div>
      <div className={`absolute bottom-40 left-16 w-4 h-4 bg-red-400 ${mounted ? 'animate-confetti' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}></div>
      <div className={`absolute top-1/4 right-1/4 w-2 h-6 bg-orange-400 rounded-full ${mounted ? 'animate-confetti' : 'opacity-0'}`} style={{ animationDelay: '0.15s' }}></div>
      <div className={`absolute bottom-1/3 right-10 w-4 h-4 bg-teal-400 rounded-full ${mounted ? 'animate-confetti' : 'opacity-0'}`} style={{ animationDelay: '0.25s' }}></div>

      {/* Main Content wrapped in the pop-in animation */}
      <div className={`flex flex-col items-center ${mounted ? 'animate-pop-in' : 'opacity-0'}`}>
        <h1 className="text-3xl font-bold text-white mb-4">Order Confirmed!</h1>
        <p className="text-white/80 text-sm leading-relaxed mb-12">
          Your order has been placed successfully. Get ready to enjoy your items!
        </p>

        {/* Rewards Icon */}
        <div className="w-24 h-24 bg-[#fbbf24] rounded-full flex items-center justify-center shadow-2xl mb-6">
          <DollarSign size={48} className="text-[#1c4028] stroke-[3]" />
        </div>

        <div className="flex flex-col items-center">
          <span className="text-white font-medium text-sm">You earned 128 reward points!</span>
          <span className="text-white/60 text-xs mt-1">Redeemable on your next purchase</span>
        </div>
      </div>

      {/* Manual skip button with a delayed fade-in */}
      <button 
        onClick={() => router.push('/order-confirmation')}
        className={`absolute bottom-12 text-white/40 text-xs hover:text-white transition ${mounted ? 'animate-pop-in' : 'opacity-0'}`}
        style={{ animationDelay: '1.2s' }}
      >
        Click to view order details...
      </button>
    </div>
  );
}