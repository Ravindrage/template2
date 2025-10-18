import React from 'react';
import { socialStats } from '../data/mock';

const Sidebar = () => {
  return (
    <aside className="space-y-6">
      {/* Social Stats */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold mb-4 border-b pb-3">STAY CONNECTED</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors cursor-pointer">
            <div>
              <div className="text-2xl font-bold">{socialStats.facebook.count}</div>
              <div className="text-sm">{socialStats.facebook.label}</div>
            </div>
            <div className="text-3xl">f</div>
          </div>
          <button className="w-full text-left border-2 border-blue-600 text-blue-600 px-4 py-2 rounded font-semibold hover:bg-blue-50 transition-colors">
            LIKE
          </button>

          <div className="flex items-center justify-between p-4 bg-blue-400 text-white rounded hover:bg-blue-500 transition-colors cursor-pointer">
            <div>
              <div className="text-2xl font-bold">{socialStats.twitter.count}</div>
              <div className="text-sm">{socialStats.twitter.label}</div>
            </div>
            <div className="text-3xl">𝕏</div>
          </div>
          <button className="w-full text-left border-2 border-blue-400 text-blue-400 px-4 py-2 rounded font-semibold hover:bg-blue-50 transition-colors">
            FOLLOW
          </button>

          <div className="flex items-center justify-between p-4 bg-red-600 text-white rounded hover:bg-red-700 transition-colors cursor-pointer">
            <div>
              <div className="text-2xl font-bold">{socialStats.youtube.count}</div>
              <div className="text-sm">{socialStats.youtube.label}</div>
            </div>
            <div className="text-3xl">▶</div>
          </div>
          <button className="w-full text-left border-2 border-red-600 text-red-600 px-4 py-2 rounded font-semibold hover:bg-red-50 transition-colors">
            SUBSCRIBE
          </button>
        </div>
      </div>

      {/* Advertisement */}
      <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-blue-500 rounded-lg shadow-md p-8 text-white text-center">
        <p className="text-sm font-semibold mb-2">- Advertisement -</p>
        <h3 className="text-2xl font-bold mb-2">Best Selling BLOG and MAGAZINE</h3>
        <p className="text-lg mb-4">Theme of All Time</p>
        <p className="text-sm mb-1">Experience the change!</p>
        <button className="bg-white/20 hover:bg-white/30 backdrop-blur text-white px-6 py-2 rounded font-semibold transition-colors border border-white/40">
          BUY NOW ›
        </button>
        <p className="text-xs mt-3 opacity-80">300 x 250 AD</p>
      </div>

      {/* Another Ad */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-500 to-pink-500 rounded-lg shadow-md p-8 text-white text-center">
        <p className="text-sm font-semibold mb-2">- Advertisement -</p>
        <h3 className="text-2xl font-bold mb-2">Best Selling BLOG and MAGAZINE</h3>
        <p className="text-lg mb-4">Theme of All Time</p>
        <button className="bg-white/20 hover:bg-white/30 backdrop-blur text-white px-6 py-2 rounded font-semibold transition-colors border border-white/40">
          BUY NOW ›
        </button>
        <p className="text-xs mt-3 opacity-80">300 x 600 AD</p>
      </div>
    </aside>
  );
};

export default Sidebar;