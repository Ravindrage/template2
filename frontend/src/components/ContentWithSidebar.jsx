import React from 'react';
import { mockArticles } from '../data/mock';

const FeaturedArticleCard = ({ article, large = false }) => {
  return (
    <article className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg mb-3 shadow-md">
        <img 
          src={article.image} 
          alt={article.title}
          className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
            large ? 'h-72' : 'h-56'
          }`}
        />
        <span className="absolute top-3 left-3 bg-gray-800 text-white text-xs font-bold px-3 py-1 uppercase">
          {article.category}
        </span>
      </div>
      <h3 className={`font-bold mb-2 group-hover:text-blue-500 transition-colors leading-tight ${
        large ? 'text-2xl' : 'text-lg'
      }`}>
        {article.title}
      </h3>
      {large && (
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{article.excerpt}</p>
      )}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <span className="font-semibold text-gray-700">{article.author}</span>
        <span>-</span>
        <span>{article.date}</span>
      </div>
    </article>
  );
};

const ArticleListItem = ({ article }) => {
  return (
    <article className="flex gap-4 group cursor-pointer">
      <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden rounded">
        <img 
          src={article.image} 
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-bold mb-1 group-hover:text-blue-500 transition-colors line-clamp-2">
          {article.title}
        </h4>
        <span className="text-xs text-gray-500">{article.date}</span>
      </div>
    </article>
  );
};

const MakeItModernSection = () => {
  const makeItModernArticles = mockArticles.filter(a => a.category === 'Make it Modern');
  
  return (
    <section className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <span className="bg-purple-600 text-white text-xs font-bold px-4 py-2 uppercase">
          MAKE IT MODERN
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {makeItModernArticles.map((article) => (
          <article key={article.id} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-lg mb-3">
              <img 
                src={article.image} 
                alt={article.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 uppercase">
                {article.category}
              </span>
            </div>
            <h3 className="text-lg font-bold group-hover:text-blue-500 transition-colors">
              {article.title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
};

const ContentWithSidebar = () => {
  const dontMissArticles = mockArticles.slice(4, 9);
  const lifestyleArticles = mockArticles.slice(9, 12);
  const sidebarArticles = mockArticles.slice(5, 9);
  const performanceArticles = mockArticles.slice(16, 18);
  const holidayRecipeArticle = mockArticles.find(a => a.category === 'Holiday Recipes');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          {/* Don't Miss Section */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-yellow-400 text-black text-xs font-bold px-4 py-2 uppercase">
                DON'T MISS
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FeaturedArticleCard article={dontMissArticles[0]} large={true} />
              <div className="space-y-4">
                {dontMissArticles.slice(1, 5).map((article) => (
                  <ArticleListItem key={article.id} article={article} />
                ))}
              </div>
            </div>
          </section>

          {/* Lifestyle News Section */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-green-600 text-white text-xs font-bold px-4 py-2 uppercase">
                LIFESTYLE NEWS
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {lifestyleArticles.map((article) => (
                <article key={article.id} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-3">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-gray-800 text-white text-xs font-bold px-3 py-1 uppercase">
                      {article.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors">
                    {article.title}
                  </h3>
                </article>
              ))}
            </div>
          </section>

          {/* Architecture Section */}
          <section>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mockArticles.slice(13, 16).map((article) => (
                <article key={article.id} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-3">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-gray-800 text-white text-xs font-bold px-3 py-1 uppercase">
                      {article.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold group-hover:text-blue-500 transition-colors">
                    {article.title}
                  </h3>
                </article>
              ))}
            </div>
          </section>

          {/* Performance Training Section */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-gray-800 text-white text-xs font-bold px-4 py-2 uppercase">
                PERFORMANCE TRAINING
              </span>
            </div>
            <div className="space-y-6">
              {performanceArticles.map((article) => (
                <article key={article.id} className="flex gap-6 group cursor-pointer">
                  <div className="relative w-64 h-40 flex-shrink-0 overflow-hidden rounded-lg">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-blue-500 transition-colors">
                      {article.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <span className="font-semibold text-gray-700">{article.author}</span>
                      <span>-</span>
                      <span>{article.date}</span>
                    </div>
                    <p className="text-gray-600 text-sm line-clamp-3">{article.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Stay Connected - moved from separate Sidebar component */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b">
              <span className="bg-gray-800 text-white text-xs font-bold px-4 py-2 uppercase">
                STAY CONNECTED
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors cursor-pointer">
                <div>
                  <div className="text-2xl font-bold">24,856</div>
                  <div className="text-sm">Fans</div>
                </div>
                <div className="text-3xl">f</div>
              </div>
              <button className="w-full text-left border-2 border-blue-600 text-blue-600 px-4 py-2 rounded font-semibold hover:bg-blue-50 transition-colors">
                LIKE
              </button>

              <div className="flex items-center justify-between p-4 bg-blue-400 text-white rounded hover:bg-blue-500 transition-colors cursor-pointer">
                <div>
                  <div className="text-2xl font-bold">3,913</div>
                  <div className="text-sm">Followers</div>
                </div>
                <div className="text-3xl">𝕏</div>
              </div>
              <button className="w-full text-left border-2 border-blue-400 text-blue-400 px-4 py-2 rounded font-semibold hover:bg-blue-50 transition-colors">
                FOLLOW
              </button>

              <div className="flex items-center justify-between p-4 bg-red-600 text-white rounded hover:bg-red-700 transition-colors cursor-pointer">
                <div>
                  <div className="text-2xl font-bold">22,700</div>
                  <div className="text-sm">Subscribers</div>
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

          {/* Make It Modern Sidebar */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b">
              <span className="bg-purple-600 text-white text-xs font-bold px-4 py-2 uppercase">
                MAKE IT MODERN
              </span>
            </div>
            <div className="space-y-6">
              {mockArticles.filter(a => a.category === 'Make it Modern').map((article) => (
                <article key={article.id} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-3">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 uppercase">
                      {article.category}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold group-hover:text-blue-500 transition-colors">
                    {article.title}
                  </h4>
                </article>
              ))}
            </div>
          </div>

          {/* Holiday Recipes */}
          {holidayRecipeArticle && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b">
                <span className="bg-purple-600 text-white text-xs font-bold px-4 py-2 uppercase">
                  HOLIDAY RECIPES
                </span>
              </div>
              <article className="group cursor-pointer">
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-500 transition-colors">
                  {holidayRecipeArticle.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="font-semibold text-gray-700">{holidayRecipeArticle.author}</span>
                  <span>-</span>
                  <span>{holidayRecipeArticle.date}</span>
                </div>
              </article>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentWithSidebar;