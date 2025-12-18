import React from 'react';
import { useAppContext } from '../contexts/AppContext';

const News: React.FC = () => {
  const { content } = useAppContext();

  return (
    <div className="pt-20 min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="bg-white dark:bg-slate-900 py-16 shadow-sm dark:shadow-none transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">{content.news.title}</h1>
          <p className="text-slate-600 dark:text-gray-400">{content.news.subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12">
          {content.data.news.map((news) => (
            <div key={news.id} className="flex flex-col md:flex-row gap-8 glass-card p-6 rounded-2xl hover:bg-white/50 dark:hover:bg-white/5 transition-colors group">
              <div className="w-full md:w-1/3 h-64 overflow-hidden rounded-xl">
                <img 
                  src={news.image} 
                  alt={news.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="text-brand-primary dark:text-brand-accent mb-2 font-medium">{news.date}</div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-brand-primary transition-colors">
                  {news.title}
                </h2>
                <p className="text-slate-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {news.summary}
                </p>
                <button className="self-start text-slate-900 dark:text-white border-b border-brand-primary hover:text-brand-primary transition-colors pb-1">
                  {content.news.readMore}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;