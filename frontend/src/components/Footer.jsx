import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold mb-4">ABOUT</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Advertise</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">SECTIONS</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Fashion</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gadgets</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Lifestyle</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Travel</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">FOLLOW US</h3>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-blue-600 rounded flex items-center justify-center transition-colors">f</a>
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-blue-400 rounded flex items-center justify-center transition-colors">𝕏</a>
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-red-600 rounded flex items-center justify-center transition-colors">▶</a>
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-pink-600 rounded flex items-center justify-center transition-colors">📷</a>
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">NEWSLETTER</h3>
            <p className="text-sm mb-3">Subscribe to our newsletter to get our newest articles instantly!</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l text-sm focus:outline-none focus:border-blue-500"
              />
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-r text-sm font-semibold transition-colors">
                Sign up
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2025 News12Paper. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed by <span className="text-white">tagDiv</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;