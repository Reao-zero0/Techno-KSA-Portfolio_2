import React from 'react';
import { useLanguage } from '../../lib/i18n';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Footer: React.FC = () => {
  const { t, locale } = useLanguage();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <div className="text-2xl font-heading font-bold tracking-widest text-white mb-6">
               {locale === 'en' ? 'TECHNO' : 'تكنو'}
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              {`${t.hero.slogan_1} ${t.hero.slogan_2}`}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-bold mb-6 text-lg">{locale === 'en' ? 'Quick Links' : 'روابط سريعة'}</h4>
            <ul className="space-y-3">
              <li><NavLink to="/about" className="text-slate-400 hover:text-blue-400 transition-colors">{t.nav.about}</NavLink></li>
              <li><NavLink to="/services" className="text-slate-400 hover:text-blue-400 transition-colors">{t.nav.services}</NavLink></li>
              <li><NavLink to="/projects" className="text-slate-400 hover:text-blue-400 transition-colors">{t.nav.projects}</NavLink></li>
              <li><NavLink to="/contact" className="text-slate-400 hover:text-blue-400 transition-colors">{t.nav.contact}</NavLink></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-heading font-bold mb-6 text-lg">{t.nav.services}</h4>
            <ul className="space-y-3">
              <li>
                <NavLink to="/services/maintenance" className="text-slate-400 hover:text-blue-400 transition-colors">
                  {locale === 'en' ? 'Production Maintenance' : 'صيانة خطوط الإنتاج'}
                </NavLink>
              </li>
              <li>
                <NavLink to="/services/installation" className="text-slate-400 hover:text-blue-400 transition-colors">
                   {locale === 'en' ? 'Equipment Installation' : 'تركيب المعدات'}
                </NavLink>
              </li>
              <li>
                <NavLink to="/services/protection" className="text-slate-400 hover:text-blue-400 transition-colors">
                  {locale === 'en' ? 'Protection Systems' : 'أنظمة الحماية'}
                </NavLink>
              </li>
              <li>
                <NavLink to="/services/supply" className="text-slate-400 hover:text-blue-400 transition-colors">
                  {locale === 'en' ? 'Spare Parts Supply' : 'قطع الغيار'}
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-bold mb-6 text-lg">{t.nav.contact}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="mt-1 text-blue-500 shrink-0" size={18} />
                <span>Riyadh, Kingdom of Saudi Arabia</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="text-blue-500 shrink-0" size={18} />
                <span>+966 50 123 4567</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="text-blue-500 shrink-0" size={18} />
                <span>info@techno-ksa.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Techno KSA. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;