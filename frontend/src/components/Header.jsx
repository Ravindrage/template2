import React, { useState } from 'react';
import { Search, ChevronDown, Menu, X } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-black text-white py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl">☀</span>
              <span className="text-lg font-semibold">91°</span>
              <span className="text-gray-400">New York</span>
            </div>
            <span className="text-gray-400 hidden md:block">Wednesday, October 15, 2025</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Sign in / Join</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors hidden md:inline">Blog</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors hidden md:inline">Forum</a>
            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors hidden md:inline">Buy now!</a>
            <div className="flex gap-3">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">f</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">📷</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">𝕏</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">▶</a>
            </div>
          </div>
        </div>
      </div>

      {/* Logo and Banner */}
      <div className="bg-white py-6 px-4 border-b">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex-1">
            <div className="flex items-baseline gap-1">
              <span className="text-4xl md:text-5xl font-black tracking-tight">NEWS</span>
              <span className="text-4xl md:text-5xl font-black tracking-tight text-blue-500">12</span>
              <span className="text-4xl md:text-5xl font-black tracking-tight">PAPER</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">the art of publishing</p>
          </div>
          <div className="hidden lg:block">
            <div className="w-[468px] h-[60px] bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 flex items-center justify-center text-white rounded">
              <div className="text-center">
                <p className="text-sm font-semibold">Best Selling BLOG and MAGAZINE</p>
                <p className="text-xs">Theme of All Time</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <button 
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <ul className="hidden lg:flex items-center gap-8 text-sm font-semibold">
              <li>
                <a href="#" className="text-blue-500 hover:text-blue-600 transition-colors border-b-2 border-blue-500 pb-4 inline-block">NEWS</a>
              </li>
              <li className="flex items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors group">
                <span>FASHION</span>
                <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
              </li>
              <li className="flex items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors group">
                <span>GADGETS</span>
                <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
              </li>
              <li>
                <a href="#" className="hover:text-blue-500 transition-colors">LIFESTYLE</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-500 transition-colors">VIDEO</a>
              </li>
              <li className="flex items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors group">
                <span>FEATURES</span>
                <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
              </li>
            </ul>

            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search size={20} />
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t">
              <ul className="flex flex-col gap-4 text-sm font-semibold">
                <li><a href="#" className="text-blue-500">NEWS</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">FASHION</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">GADGETS</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">LIFESTYLE</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">VIDEO</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">FEATURES</a></li>
              </ul>
            </div>
          )}
        </div>
      </nav>

      {/* Trending Banner */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="bg-gray-800 text-white text-xs font-bold px-3 py-1.5 uppercase">Trending Now</span>
            <span className="text-sm text-gray-700">Another Big Apartment Project Slated for Broad Ripple Company</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;