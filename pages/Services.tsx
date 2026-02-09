import React from 'react';
import { useLanguage } from '../lib/i18n';
import SectionHeading from '../components/ui/SectionHeading';
import { servicesData } from '../data/content';
import { Settings, Wrench, ShieldCheck, Package, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ReactNode> = {
  Settings: <Settings size={40} />,
  Wrench: <Wrench size={40} />,
  ShieldCheck: <ShieldCheck size={40} />,
  Package: <Package size={40} />,
};

const Services: React.FC = () => {
  const { locale, dir, t } = useLanguage();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-[#0F172A] pb-20">
       <div className="h-64 bg-slate-900 relative flex items-center justify-center overflow-hidden border-b border-slate-800">
         <div className="absolute inset-0 bg-luxury/5 pattern-grid-lg opacity-20"></div>
         <h1 className="text-4xl md:text-5xl font-heading font-bold text-white relative z-10">
           {t.nav.services}
         </h1>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-xl hover:border-blue-500 transition-all duration-300 group h-full flex flex-col"
            >
              <div className="flex-grow">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-slate-900 rounded-lg flex items-center justify-center text-blue-500 border border-slate-700 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {iconMap[service.icon]}
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-white mb-3">
                      {locale === 'en' ? service.title_en : service.title_ar}
                    </h3>
                    <p className="text-slate-400 leading-relaxed mb-6">
                      {locale === 'en' ? service.desc_en : service.desc_ar}
                    </p>
                    <ul className="space-y-2 mb-6 text-sm text-slate-500">
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-luxury rounded-full" /> {locale === 'en' ? 'Certified Quality' : 'جودة معتمدة'}</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-luxury rounded-full" /> {locale === 'en' ? 'Expert Implementation' : 'تطبيق احترافي'}</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="pt-6 border-t border-slate-700 mt-auto">
                 <Link to={`/services/${service.id}`} className="inline-block w-full">
                    <button className="text-blue-400 font-bold text-sm uppercase tracking-wider flex items-center justify-between w-full hover:text-blue-300 transition-colors group-hover:translate-x-1 rtl:group-hover:-translate-x-1 duration-300">
                      <span>{locale === 'en' ? 'View Details' : 'عرض التفاصيل'}</span> <Arrow size={16} />
                    </button>
                 </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;