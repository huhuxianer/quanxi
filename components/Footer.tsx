import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Github } from 'lucide-react';
import { COMPANY_FULL_NAME, COMPANY_FULL_NAME_EN } from '../constants';
import { useAppContext } from '../contexts/AppContext';
import Logo from './Logo';

const Footer: React.FC = () => {
  const { content, language } = useAppContext();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-white/10 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <Logo className="w-8 h-8" />
              <span className="text-slate-900 dark:text-white font-bold text-lg">
                {language === 'zh' ? COMPANY_FULL_NAME : COMPANY_FULL_NAME_EN}
              </span>
            </div>
            <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">
              {content.footer.desc}
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-slate-400 hover:text-brand-primary dark:text-gray-400 dark:hover:text-brand-accent transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-brand-primary dark:text-gray-400 dark:hover:text-brand-accent transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-brand-primary dark:text-gray-400 dark:hover:text-brand-accent transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-4">{content.footer.quickLinks}</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-gray-400">
              {content.nav.items.map(item => (
                <li key={item.path}><Link to={item.path} className="hover:text-brand-primary transition-colors">{item.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-4">{content.footer.coreBusiness}</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-gray-400">
              {content.data.services.slice(0,4).map(s => (
                <li key={s.id}><Link to="/solutions" className="hover:text-brand-primary transition-colors">{s.title}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-4">{content.footer.contact}</h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-gray-400">
              <li className="flex items-start">
                <span className="block">{content.contact.info.address}</span>
              </li>
              <li>{content.contact.info.phone}</li>
              <li>{content.contact.info.email}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-white/5 mt-12 pt-8 text-center text-sm text-slate-500 dark:text-gray-500">
          <p>&copy; {year} {language === 'zh' ? COMPANY_FULL_NAME : COMPANY_FULL_NAME_EN}. {content.footer.rights}</p>
          <p className="mt-2">蜀ICP备12345678号-1</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;