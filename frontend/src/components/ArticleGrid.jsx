import React from 'react';

const ArticleGrid = ({ title, articles, badge = null }) => {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        {badge && (
          <span className={`text-xs font-bold px-4 py-2 uppercase ${
            badge === 'DON\'T MISS' ? 'bg-yellow-400 text-black' :
            badge === 'LIFESTYLE NEWS' ? 'bg-green-600 text-white' :
            badge === 'PERFORMANCE TRAINING' ? 'bg-gray-800 text-white' :
            'bg-purple-600 text-white'
          }`}>
            {badge}
          </span>
        )}
        {title && <h2 className="text-2xl font-bold">{title}</h2>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <article key={article.id} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-lg mb-4 shadow-md">
              <img 
                src={article.image} 
                alt={article.title}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 uppercase ${
                article.category === 'Architecture' ? 'bg-gray-800 text-white' :
                article.category === 'Interiors' ? 'bg-orange-500 text-white' :
                article.category === 'Make it Modern' ? 'bg-blue-600 text-white' :
                article.category === 'Performance Training' ? 'bg-gray-800 text-white' :
                'bg-blue-500 text-white'
              }`}>
                {article.category}
              </span>
            </div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors leading-tight">
              {article.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="font-semibold text-gray-700">{article.author}</span>
              <span>-</span>
              <span>{article.date}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ArticleGrid;