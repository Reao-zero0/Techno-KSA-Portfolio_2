import React from 'react';
import { useParams, Navigate, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../lib/i18n';
import { servicesData } from '../data/content';
import Button from '../components/ui/Button';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { locale, t, dir } = useLanguage();
  const navigate = useNavigate();

  const service = servicesData.find(s => s.id === id);

  // Guard clause: If service not found, redirect.
  // We return null after the Navigate component to ensure no code below tries to access 'service' properties.
  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const ListIcon = CheckCircle2;

  const handleRequestService = () => {
      navigate('/contact');
  };

  return (
    <div className="min-h-screen bg-[#0F172A] pb-20">
      {/* Hero Image Header */}
      <div className="h-[40vh] relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900/50 z-10"></div>
        <img 
            src={service.image} 
            alt={locale === 'en' ? service.title_en : service.title_ar} 
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-end pb-12 container mx-auto px-4 md:px-8">
            <Link to="/services" className="text-white/80 hover:text-white flex items-center gap-2 mb-4 transition-colors w-fit">
                <BackIcon size={20} />
                <span>{t.serviceDetail.back}</span>
            </Link>
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-heading font-bold text-white shadow-sm"
            >
                {locale === 'en' ? service.title_en : service.title_ar}
            </motion.h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-2 space-y-8"
            >
                <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-8">
                    <h2 className="text-2xl font-heading font-bold text-white mb-4">
                        {locale === 'en' ? 'Overview' : 'نظرة عامة'}
                    </h2>
                    <p className="text-slate-300 leading-relaxed text-lg">
                        {locale === 'en' ? service.content_en : service.content_ar}
                    </p>
                </div>

                <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-8">
                    <h2 className="text-2xl font-heading font-bold text-white mb-6 flex items-center gap-3">
                       {t.serviceDetail.features}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {(locale === 'en' ? service.features_en : service.features_ar).map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-slate-800 rounded-lg">
                                <ListIcon className="text-blue-500 shrink-0 mt-1" size={20} />
                                <span className="text-slate-200 font-medium">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Sidebar CTA */}
            <div className="lg:col-span-1">
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 sticky top-24">
                    <h3 className="text-xl font-bold text-white mb-4">
                        {locale === 'en' ? 'Interested in this service?' : 'مهتم بهذه الخدمة؟'}
                    </h3>
                    <p className="text-slate-400 mb-6 text-sm">
                        {locale === 'en' 
                        ? 'Contact our experts today to get a quote or schedule a consultation specifically for this service.' 
                        : 'تواصل مع خبرائنا اليوم للحصول على عرض سعر أو تحديد موعد استشارة مخصصة لهذه الخدمة.'}
                    </p>
                    <Button onClick={handleRequestService} variant="luxury" className="w-full">
                        {t.serviceDetail.cta}
                    </Button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;