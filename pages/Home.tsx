import React, { useState } from 'react';
import { useLanguage } from '../lib/i18n';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import { servicesData, companyStats } from '../data/content';
import { ArrowRight, ArrowLeft, Settings, Wrench, ShieldCheck, Package, Quote, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';

const iconMap: Record<string, React.ReactNode> = {
  Settings: <Settings size={32} />,
  Wrench: <Wrench size={32} />,
  ShieldCheck: <ShieldCheck size={32} />,
  Package: <Package size={32} />,
};

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-800 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left rtl:text-right focus:outline-none group"
      >
        <span className={`text-lg font-medium transition-colors ${isOpen ? 'text-blue-400' : 'text-slate-200 group-hover:text-white'}`}>
          {question}
        </span>
        <span className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          {isOpen ? <ChevronUp className="text-blue-400" /> : <ChevronDown className="text-slate-500" />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-slate-400 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Home: React.FC = () => {
  const { t, locale, dir } = useLanguage();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-[#0F172A] overflow-hidden">
        {/* Abstract Background Mesh */}
        <div className="absolute inset-0 z-0 opacity-20">
           <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px] mix-blend-screen animate-pulse"></div>
           <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#D4AF37] rounded-full blur-[120px] mix-blend-screen opacity-50"></div>
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #334155 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center text-center">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5 }}
             className="mb-6"
          >
             <span className="bg-slate-800/50 border border-slate-700 text-blue-400 px-4 py-1.5 rounded-full text-sm font-heading tracking-wider uppercase backdrop-blur-sm">
               {locale === 'en' ? 'Industrial Leaders' : 'رواد الصناعة'}
             </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-black text-white leading-tight mb-8 max-w-5xl"
          >
            {/* Split slogan specifically to allow line break in Arabic on Desktop */}
            <span className="inline-block md:block">{t.hero.slogan_1}</span>
            {' '}
            <span className="inline-block md:block text-blue-500">{t.hero.slogan_2}</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-slate-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
          >
            {t.hero.sub}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <NavLink to="/services">
              <Button size="lg" variant="primary">
                {t.hero.cta_primary} <Arrow size={20} />
              </Button>
            </NavLink>
            <NavLink to="/contact">
              <Button size="lg" variant="outline">
                {t.hero.cta_secondary}
              </Button>
            </NavLink>
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-20 bg-slate-900 border-y border-slate-800 relative z-20">
        <div className="container mx-auto px-4 md:px-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {Object.entries(companyStats).map(([key, value], idx) => (
               <motion.div 
                 key={key}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
                 className="text-center group p-4 rounded-lg hover:bg-slate-800/50 transition-colors"
               >
                 <div className="text-4xl md:text-5xl font-heading font-bold text-luxury mb-3">{value}</div>
                 <div className="h-1 w-12 bg-blue-600 mx-auto mb-3 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                 <div className="text-slate-300 text-sm md:text-base font-bold tracking-wide">
                   {t.stats[key as keyof typeof t.stats]}
                 </div>
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 bg-[#0F172A]">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading 
            title={t.nav.services} 
            subtitle={locale === 'en' ? 'Comprehensive solutions tailored for modern industry.' : 'حلول شاملة مصممة للصناعة الحديثة.'} 
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 p-6 rounded-lg hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-slate-900 rounded-lg flex items-center justify-center text-blue-500 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors border border-slate-700">
                  {iconMap[service.icon]}
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-3">
                  {locale === 'en' ? service.title_en : service.title_ar}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {locale === 'en' ? service.desc_en : service.desc_ar}
                </p>
                <div className="absolute bottom-6 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-blue-400 text-sm font-bold flex items-center gap-2">
                    {locale === 'en' ? 'Learn More' : 'المزيد'} <Arrow size={14} />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <SectionHeading 
            title={t.testimonials.title}
            subtitle={t.testimonials.subtitle}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.testimonials.items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-[#0F172A] p-8 rounded-xl border border-slate-800 relative"
              >
                <div className="absolute -top-4 right-8 rtl:right-auto rtl:left-8 bg-blue-600 text-white p-3 rounded-full">
                  <Quote size={20} />
                </div>
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} className="text-luxury fill-luxury" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed italic">
                  "{item.content}"
                </p>
                <div className="flex items-center gap-4 border-t border-slate-800 pt-6">
                  <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center font-heading font-bold text-blue-500">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{item.name}</h4>
                    <p className="text-slate-500 text-xs">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-[#0F172A]">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
           <SectionHeading 
            title={t.faq.title}
            subtitle={t.faq.subtitle}
          />
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 md:p-10 border border-slate-800">
            {t.faq.items.map((item, idx) => (
              <FAQItem key={idx} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA BANNER */}
      <section className="py-20 bg-gradient-to-r from-blue-900/40 to-slate-900 border-t border-slate-800">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              {locale === 'en' ? 'Ready to Optimize Your Production?' : 'مستعد لتحسين إنتاجك؟'}
            </h2>
            <p className="text-slate-300 mb-8 max-w-2xl">
              {locale === 'en' ? 'Contact our engineering team today for a comprehensive assessment.' : 'تواصل مع فريقنا الهندسي اليوم للحصول على تقييم شامل.'}
            </p>
            <div className="flex justify-center w-full">
              <NavLink to="/contact">
                <Button size="lg" variant="luxury">
                  {t.contact.title}
                </Button>
              </NavLink>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;