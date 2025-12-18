import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop", // Earth/Network
  "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?q=80&w=1974&auto=format&fit=crop", // AI/Face/Particles
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop"  // Matrix/Code/Security
];

const Home: React.FC = () => {
  const { content, theme } = useAppContext();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Carousel */}
        <div className="absolute inset-0 z-0">
          {HERO_IMAGES.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img 
                src={img} 
                alt={`Slide ${index + 1}`} 
                className="w-full h-full object-cover"
              />
              {/* Dark Overlay for text readability */}
              <div className="absolute inset-0 bg-slate-900/60 dark:bg-slate-950/70 mix-blend-multiply"></div>
            </div>
          ))}
          
           {/* Theme Gradients Overlay */}
          <div className={`absolute inset-0 mix-blend-overlay ${theme === 'dark' ? 'bg-blue-900/30' : 'bg-blue-100/20'}`}></div>
          
          {/* Animated Mesh Grid */}
          <div className={`absolute inset-0 z-0 opacity-20 ${theme === 'dark' ? "bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')]" : "bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4zKSIvPjwvc3ZnPg==')]"} `}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-float mb-8">
            <span className="inline-block px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 dark:text-blue-300 text-sm font-semibold tracking-wide backdrop-blur-sm">
              {content.home.hero.badge}
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-blue-400 dark:from-white dark:via-blue-200 dark:to-blue-500 mb-6 tracking-tight text-glow drop-shadow-lg">
            {content.home.hero.title1}<br />
            <span className="text-4xl md:text-6xl text-white">{content.home.hero.title2}</span>
          </h1>
          <p className="mt-4 text-xl text-gray-200 dark:text-gray-300 max-w-3xl mx-auto mb-10 font-light drop-shadow-md">
            {content.home.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/solutions"
              className="px-8 py-4 bg-brand-primary hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/25 flex items-center justify-center border border-transparent"
            >
              {content.home.hero.btnSolution} <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link 
              to="/contact"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-lg font-semibold backdrop-blur-md border border-white/20 transition-all duration-300 flex items-center justify-center shadow-lg"
            >
              {content.home.hero.btnContact}
            </Link>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-brand-primary w-8' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Intro & Stats */}
      <section className="py-20 bg-white dark:bg-slate-950 relative border-t border-slate-100 dark:border-white/5 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                {content.home.intro.title1}<span className="text-brand-primary dark:text-brand-accent">{content.home.intro.title2}</span>
              </h2>
              <p className="text-slate-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
                {content.home.intro.desc}
              </p>
              <div className="grid grid-cols-2 gap-6">
                {content.data.stats.map((stat, index) => (
                  <div key={index} className="p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-brand-primary/50 transition-colors">
                    <stat.icon className="w-8 h-8 text-brand-primary dark:text-brand-accent mb-2" />
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                    <div className="text-sm text-slate-500 dark:text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-purple-600/10 rounded-2xl blur-2xl"></div>
              <img 
                src="https://picsum.photos/800/600?tech" 
                alt="AI Technology" 
                className="relative rounded-2xl border border-slate-200 dark:border-white/10 shadow-2xl z-10 w-full object-cover h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">{content.home.services.title}</h2>
            <p className="text-slate-600 dark:text-gray-400">{content.home.services.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.data.services.map((service) => (
              <Link to="/solutions" key={service.id} className="group">
                <div className="h-full glass-card p-8 rounded-2xl transition-all duration-300 group-hover:shadow-xl group-hover:shadow-blue-500/10 dark:group-hover:bg-white/10 dark:group-hover:shadow-blue-900/20 group-hover:-translate-y-2">
                  <div className="w-14 h-14 bg-brand-primary/10 dark:bg-brand-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-primary/20 dark:group-hover:bg-brand-primary/40 transition-colors">
                    <service.icon className="w-8 h-8 text-brand-primary dark:text-brand-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="flex items-center text-brand-primary text-sm font-medium dark:group-hover:text-brand-accent">
                    {content.home.services.learnMore} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Partners / Clients */}
      <section className="py-16 bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-white/5 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-slate-400 dark:text-gray-500 text-sm tracking-wider uppercase mb-8">
            {content.home.clients}
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
             {/* Updated Client List with text cards */}
             {content.home.clientList.map((client, i) => (
               <div key={i} className="px-6 py-3 bg-slate-100 dark:bg-white/5 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center">
                 <span className="text-slate-600 dark:text-gray-300 font-semibold text-sm md:text-base whitespace-nowrap">{client}</span>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* News Preview */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/30 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{content.home.news.title}</h2>
              <p className="text-slate-600 dark:text-gray-400">{content.home.news.subtitle}</p>
            </div>
            <Link to="/news" className="text-brand-primary hover:text-blue-700 dark:hover:text-white transition-colors flex items-center">
              {content.home.news.more} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.data.news.slice(0, 3).map((news) => (
              <div key={news.id} className="group cursor-pointer">
                <div className="overflow-hidden rounded-xl mb-4 h-48 relative">
                  <div className="absolute inset-0 bg-brand-primary/10 dark:bg-brand-primary/20 group-hover:opacity-0 transition-opacity z-10"></div>
                  <img 
                    src={news.image} 
                    alt={news.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="text-brand-primary dark:text-brand-accent text-sm mb-2">{news.date}</div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-primary transition-colors line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-slate-600 dark:text-gray-400 text-sm line-clamp-2">
                  {news.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-primary/10 dark:bg-brand-primary/10"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">{content.home.cta.title}</h2>
          <p className="text-slate-600 dark:text-gray-300 text-lg mb-10">
            {content.home.cta.desc}
          </p>
          <Link 
            to="/contact"
            className="inline-flex items-center px-10 py-4 bg-white text-brand-primary rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl"
          >
            {content.home.cta.btn} <ExternalLink className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;