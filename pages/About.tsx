import React from 'react';
import { useLanguage } from '../lib/i18n';
import SectionHeading from '../components/ui/SectionHeading';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  const { locale } = useLanguage();

  const features = locale === 'en' ? [
    "ISO Certified Processes",
    "24/7 Emergency Support",
    "Certified Engineering Team",
    "Latest Diagnostic Technology"
  ] : [
    "عمليات معتمدة من ISO",
    "دعم طوارئ 24/7",
    "فريق هندسي معتمد",
    "أحدث تقنيات التشخيص"
  ];

  return (
    <div className="min-h-screen bg-[#0F172A] pb-20">
      <div className="h-64 bg-slate-900 relative flex items-center justify-center overflow-hidden border-b border-slate-800">
         <div className="absolute inset-0 bg-blue-900/10 pattern-grid-lg opacity-20"></div>
         <h1 className="text-4xl md:text-5xl font-heading font-bold text-white relative z-10">
           {locale === 'en' ? 'About Us' : 'من نحن'}
         </h1>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: locale === 'en' ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading 
              align="left"
              title={locale === 'en' ? 'Techno KSA' : 'تكنو السعودية'}
              subtitle={locale === 'en' ? 'Leading the way in Industrial Innovation.' : 'الريادة في الابتكار الصناعي.'}
              className="mb-8"
            />
            <div className="space-y-6 text-slate-400 leading-relaxed text-lg">
              <p>
                {locale === 'en' 
                  ? "Founded with a vision to revolutionize the industrial sector in Saudi Arabia, Techno KSA has grown to become a cornerstone in industrial automation and maintenance. We bridge the gap between global technology standards and local industrial needs."
                  : "تأسست تكنو السعودية برؤية تهدف إلى إحداث ثورة في القطاع الصناعي في المملكة، وقد نمت لتصبح ركيزة أساسية في الأتمتة الصناعية والصيانة. نحن نسد الفجوة بين معايير التكنولوجيا العالمية والاحتياجات الصناعية المحلية."}
              </p>
              <p>
                {locale === 'en' 
                  ? "Our deep understanding of production lines, coupled with our partnerships with major global manufacturers, allows us to deliver unmatched service quality and reliability."
                  : "إن فهمنا العميق لخطوط الإنتاج، إلى جانب شراكاتنا مع كبرى الشركات المصنعة العالمية، يتيح لنا تقديم جودة خدمة وموثوقية لا مثيل لها."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {features.map((feat, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-200">
                  <CheckCircle2 className="text-green-500 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-600 rounded-lg blur-[20px] opacity-20"></div>
            <img 
              src="https://picsum.photos/800/600?random=10" 
              alt="Industrial Factory" 
              className="rounded-lg shadow-2xl border border-slate-700 relative z-10 w-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;