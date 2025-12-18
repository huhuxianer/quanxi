import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { COMPANY_NAME, COMPANY_NAME_EN } from '../constants';
import { useAppContext } from '../contexts/AppContext';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { content, language, setLanguage, theme, toggleTheme } = useAppContext();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/80 dark:bg-brand-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center space-x-3">
            <Logo className="w-10 h-10 drop-shadow-lg" />
            <span className={`font-bold text-xl tracking-wider transition-colors ${scrolled ? 'text-slate-900 dark:text-white' : 'text-white'}`}>
              {language === 'zh' ? COMPANY_NAME : COMPANY_NAME_EN}
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {content.nav.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-brand-primary dark:text-brand-accent scale-105'
                        : scrolled 
                           ? 'text-slate-600 hover:text-brand-primary dark:text-gray-300 dark:hover:text-white' 
                           : 'text-gray-200 hover:text-white'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              <div className="flex items-center space-x-2 pl-4 border-l border-gray-200 dark:border-white/10">
                {/* Theme Toggle */}
                <button 
                  onClick={toggleTheme}
                  className={`p-2 rounded-full transition-colors ${
                    scrolled 
                      ? 'text-slate-600 hover:bg-slate-100 dark:text-gray-300 dark:hover:bg-white/10' 
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                  aria-label="Toggle Theme"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                {/* Lang Toggle */}
                <button 
                  onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
                  className={`flex items-center space-x-1 px-2 py-1 rounded transition-colors ${
                    scrolled 
                      ? 'text-slate-600 hover:bg-slate-100 dark:text-gray-300 dark:hover:bg-white/10' 
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  <span className="text-xs font-bold">{language === 'zh' ? 'EN' : '中'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-4">
             {/* Mobile Toggles */}
              <button 
                  onClick={toggleTheme}
                  className="text-gray-400 hover:text-white focus:outline-none"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button 
                  onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
                  className="text-gray-400 hover:text-white focus:outline-none font-bold text-sm"
              >
                  {language === 'zh' ? 'EN' : '中'}
              </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-brand-dark/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {content.nav.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive
                      ? 'text-brand-primary bg-slate-100 dark:text-brand-accent dark:bg-white/5'
                      : 'text-slate-700 hover:text-brand-primary dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/5'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;