import React from 'react';
import { mockArticles } from '../data/mock';

const FeaturedSection = () => {
  const featured = mockArticles.find(a => a.featured);
  const sideArticles = mockArticles.slice(1, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Main Featured Article */}
        <div className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg">
          <img 
            src={featured.image} 
            alt={featured.title}
            className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 uppercase inline-block mb-3">
              {featured.category}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-3 leading-tight group-hover:text-blue-400 transition-colors">
              {featured.title}
            </h2>
            <div className="flex items-center gap-3 text-sm">
              <span className="font-semibold">{featured.author}</span>
              <span className="text-gray-300">-</span>
              <span className="text-gray-300">{featured.date}</span>
            </div>
          </div>
        </div>

        {/* Side Articles Grid */}
        <div className="grid grid-cols-1 gap-6">
          {sideArticles.map((article) => (
            <div key={article.id} className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg h-[156px]">
              <img 
                src={article.image} 
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
              <div className="absolute inset-0 p-6 flex flex-col justify-center">
                <span className={`text-white text-xs font-bold px-3 py-1 uppercase inline-block mb-2 w-fit ${
                  article.category === 'GADGETS' ? 'bg-purple-600' :
                  article.category === 'TRAVEL' ? 'bg-pink-600' :
                  'bg-blue-600'
                }`}>
                  {article.category}
                </span>
                <h3 className="text-white text-xl font-bold group-hover:text-blue-400 transition-colors">
                  {article.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;