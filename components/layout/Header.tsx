import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../lib/i18n';
import { Menu, X, Globe, Phone } from 'lucide-react';
import Button from '../ui/Button';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const { t, locale, setLocale, dir } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const toggleLanguage = () => {
    setLocale(locale === 'en' ? 'ar' : 'en');
  };

  const navItems = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.services, href: '/services' },
    { label: t.nav.projects, href: '/projects' },
    { label: t.nav.contact, href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-800">
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="text-2xl font-heading font-bold tracking-widest text-white flex items-center gap-2">
           <div className="w-8 h-8 bg-blue-600 rounded-sm flex items-center justify-center">
             <span className="text-white text-lg">T</span>
           </div>
           <span className={locale === 'ar' ? 'font-sans' : ''}>
             {locale === 'en' ? 'TECHNO' : 'تكنو'}
           </span>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink 
              key={item.href}
              to={item.href} 
              className={({ isActive }) => cn(
                "text-sm font-medium transition-colors hover:text-blue-400 font-heading tracking-wide",
                isActive ? "text-blue-500" : "text-slate-300"
              )}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <Globe className="w-5 h-5" />
            <span className="uppercase text-sm font-bold">{locale === 'en' ? 'AR' : 'EN'}</span>
          </button>
          
          <NavLink to="/contact">
            <Button size="sm" variant="luxury" className="hidden lg:flex">
              {t.nav.cta}
            </Button>
          </NavLink>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800 overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <NavLink 
                  key={item.href}
                  to={item.href} 
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => cn(
                    "block p-3 rounded-lg text-center font-heading transition-colors",
                    isActive ? "bg-slate-800 text-blue-400" : "text-slate-300"
                  )}
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="flex justify-center gap-4 pt-4 border-t border-slate-800">
                <button onClick={toggleLanguage} className="flex items-center gap-2 text-slate-300">
                  <Globe className="w-5 h-5" />
                  <span>{locale === 'en' ? 'العربية' : 'English'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;