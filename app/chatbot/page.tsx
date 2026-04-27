"use client";
import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronLeft, Bell, ShoppingCart, Bot, MoreVertical, 
  Package, RotateCcw, Headphones, Paperclip, Smile, Check, Send
} from 'lucide-react';
import Link from 'next/link';

export default function AiChat() {
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial chat history matching your design
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi! I'm your shopping assistant. How can I help you today? 👋",
      time: '10:30 AM',
      type: 'text'
    },
    {
      id: 2,
      sender: 'user',
      text: "Where is my order #12345?",
      time: '10:31 AM',
      type: 'text'
    },
    {
      id: 3,
      sender: 'bot',
      text: "I'm looking that up for you...\n\nYour order is currently **being processed** and is expected to ship within **2 days**. 📦",
      time: '10:31 AM',
      type: 'order-card'
    }
  ]);

  // Auto-scroll to bottom when messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const newUserMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate Bot Response after a delay
    setTimeout(() => {
      const newBotMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: "Thanks for reaching out! I'm just a demo prototype right now, but your UI looks absolutely amazing! 🚀",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text'
      };
      setMessages(prev => [...prev, newBotMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full min-h-screen w-full bg-white animate-in fade-in duration-500 relative">
      
      {/* Header - Pale yellow background */}
      <div className="bg-[#fdf8e3] w-full px-6 pt-14 pb-6 flex justify-between items-center z-10 shrink-0">
        <Link href="/dashboard" className="w-10 h-10 bg-[#e6db65] rounded-full flex items-center justify-center cursor-pointer shadow-sm hover:bg-[#d9ce5b] transition">
          <ChevronLeft className="text-[#1c4028]" size={24} />
        </Link>
        <h1 className="font-bold text-[#1c4028] text-xl tracking-wide">Ai chat</h1>
        <div className="flex items-center gap-4">
          <div className="relative cursor-pointer">
            <Bell className="text-gray-900" size={24} />
            <span className="absolute -top-1 -right-1.5 bg-[#961e1e] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-[2.5px] border-[#fdf8e3]">2</span>
          </div>
          <Link href="/cart" className="cursor-pointer hover:opacity-70 transition">
            <ShoppingCart className="text-gray-900" size={24} />
          </Link>
        </div>
      </div>

      {/* Bot Info Sub-header */}
      <div className="px-6 py-4 flex items-center justify-between shrink-0 bg-white z-10 border-b border-transparent">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#1c4028] rounded-full flex items-center justify-center text-white shrink-0 shadow-sm">
            <Bot size={24} />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-gray-900 text-[17px] leading-tight">Luvia Assistant</span>
            <div className="flex items-center gap-1 mt-0.5">
              <div className="w-2 h-2 rounded-full bg-[#3b6631]"></div>
              <span className="text-[#3b6631] text-xs font-semibold">Online</span>
            </div>
          </div>
        </div>
        <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-900 hover:bg-gray-50 transition">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Chat Area (Scrollable) */}
      <div className="flex-1 overflow-y-auto px-4 pb-28 pt-2">
        
        {/* Date Divider */}
        <div className="flex items-center gap-4 my-6 px-4">
          <div className="h-px bg-gray-300 flex-1"></div>
          <span className="text-xs font-semibold text-gray-900">Today</span>
          <div className="h-px bg-gray-300 flex-1"></div>
        </div>

        {/* Dynamic Message Mapping */}
        {messages.map((msg, index) => {
          const isBot = msg.sender === 'bot';
          
          return (
            <React.Fragment key={msg.id}>
              {/* Bot Message Layout */}
              {isBot && (
                <div className={`flex items-end gap-2 mb-4 ${index > 0 && messages[index - 1].sender === 'bot' ? 'ml-10' : ''}`}>
                  {/* Only show avatar for the first bot message in a sequence */}
                  {(index === 0 || messages[index - 1].sender !== 'bot') && (
                    <div className="w-8 h-8 bg-[#1c4028] rounded-full flex items-center justify-center text-white shrink-0 mb-5 shadow-sm">
                      <Bot size={16} />
                    </div>
                  )}
                  
                  <div className="flex flex-col w-full">
                    <div className={`bg-white border border-gray-200 px-5 py-4 max-w-[280px] shadow-sm ${index > 0 && messages[index - 1].sender === 'bot' ? 'rounded-[20px] rounded-tl-sm mb-3' : 'rounded-[20px] rounded-bl-sm'}`}>
                      {/* Handle bold markdown parsing for demo */}
                      <p className="text-[15px] text-gray-900 leading-relaxed" 
                         dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-extrabold">$1</strong>').replace(/\n/g, '<br />') }} 
                      />
                    </div>
                    
                    {/* Special Inline Order Card Attachment */}
                    {msg.type === 'order-card' && (
                      <div className="bg-white border border-gray-200 rounded-[20px] p-3 max-w-[300px] flex items-center justify-between shadow-sm mt-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#1c4028] rounded-full flex items-center justify-center text-white shrink-0">
                            <Package size={18} />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[13px] font-extrabold text-gray-900">Order #12345</span>
                            <span className="text-[11px] text-gray-500 font-medium">Processing · Ships in 2 days</span>
                          </div>
                        </div>
                        <span className="bg-[#1c4028] text-white text-[10px] font-bold px-3 py-1 rounded-full">
                          Active
                        </span>
                      </div>
                    )}
                    <span className="text-[10px] text-gray-900 mt-1.5 ml-1 font-medium">{msg.time}</span>
                  </div>
                </div>
              )}

              {/* Quick Action Chips (Only show after the very first welcome message) */}
              {index === 0 && (
                <div className="flex gap-2 mb-6 ml-10 overflow-x-auto pb-1 no-scrollbar">
                  <button className="flex items-center gap-1.5 bg-white border border-gray-200 px-4 py-2 rounded-full whitespace-nowrap hover:bg-gray-50 transition shadow-sm active:scale-95">
                    <Package size={14} className="text-gray-900" />
                    <span className="text-sm font-semibold text-gray-900">Track Order</span>
                  </button>
                  <button className="flex items-center gap-1.5 bg-white border border-gray-200 px-4 py-2 rounded-full whitespace-nowrap hover:bg-gray-50 transition shadow-sm active:scale-95">
                    <RotateCcw size={14} className="text-gray-900" />
                    <span className="text-sm font-semibold text-gray-900">Returns</span>
                  </button>
                  <button className="flex items-center gap-1.5 bg-white border border-gray-200 px-4 py-2 rounded-full whitespace-nowrap hover:bg-gray-50 transition shadow-sm active:scale-95">
                    <Headphones size={14} className="text-gray-900" />
                    <span className="text-sm font-semibold text-gray-900">Support</span>
                  </button>
                </div>
              )}

              {/* User Message Layout */}
              {!isBot && (
                <div className="flex flex-col items-end mb-6 animate-in slide-in-from-right-4 fade-in duration-300">
                  <div className="bg-[#1c4028] text-white rounded-[20px] rounded-br-sm px-5 py-4 max-w-[280px] shadow-md">
                    <p className="text-[15px] leading-relaxed">
                      {msg.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 mt-1.5 mr-1">
                    <span className="text-[10px] text-gray-900 font-medium">{msg.time}</span>
                    <Check size={12} className="text-[#3b6631]" />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}

        {/* Bot Typing Indicator (Shows when isTyping is true) */}
        {isTyping && (
          <div className="flex items-end gap-2 mb-4 animate-in fade-in duration-300">
            <div className="w-8 h-8 bg-[#1c4028] rounded-full flex items-center justify-center text-white shrink-0 mb-5 shadow-sm">
              <Bot size={16} />
            </div>
            <div className="flex flex-col">
              <div className="bg-white border border-gray-200 rounded-[20px] rounded-bl-sm px-4 py-3 shadow-sm flex items-center gap-1.5 w-[68px]">
                <div className="w-2 h-2 bg-gray-900 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-900 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-900 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}

        {/* Invisible div to scroll to */}
        <div ref={messagesEndRef} />

      </div>

      {/* Fixed Bottom Input Area */}
      <div className="absolute bottom-0 left-0 w-full bg-white px-4 py-4 pb-6 flex items-center gap-3 z-20">
        <button className="w-12 h-12 rounded-full border-2 border-gray-900 flex items-center justify-center text-gray-900 shrink-0 hover:bg-gray-50 transition active:scale-95">
          <Paperclip size={20} />
        </button>
        <div className="flex-1 relative">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..." 
            className="w-full border-2 border-gray-900 rounded-full py-3 pl-5 pr-12 text-[15px] text-gray-900 placeholder-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#1c4028]/20 transition-all"
          />
          <button 
            onClick={handleSendMessage}
            className={`absolute right-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${inputValue.trim() ? 'text-[#1c4028] hover:text-[#3b6631]' : 'text-gray-900 hover:opacity-70'}`}
          >
            {inputValue.trim() ? <Send size={20} /> : <Smile size={22} />}
          </button>
        </div>
      </div>

      {/* Global styles for hiding scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />

    </div>
  );
}