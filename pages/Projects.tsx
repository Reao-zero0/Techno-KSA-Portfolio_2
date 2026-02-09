import React from 'react';
import { useLanguage } from '../lib/i18n';
import SectionHeading from '../components/ui/SectionHeading';
import { projectsData } from '../data/content';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  const { locale, t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#0F172A] pb-20">
       <div className="h-64 bg-slate-900 relative flex items-center justify-center overflow-hidden border-b border-slate-800">
         <div className="absolute inset-0 bg-blue-900/10 opacity-20"></div>
         <h1 className="text-4xl md:text-5xl font-heading font-bold text-white relative z-10">
           {t.nav.projects}
         </h1>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-xl overflow-hidden bg-slate-800 border border-slate-700"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={locale === 'en' ? project.title_en : project.title_ar}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 rtl:right-4 rtl:left-4">
                   <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full mb-2">
                     {locale === 'en' ? project.category_en : project.category_ar}
                   </span>
                   <h3 className="text-xl font-heading font-bold text-white">
                     {locale === 'en' ? project.title_en : project.title_ar}
                   </h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-400 text-sm">
                  {locale === 'en' 
                   ? "Successfully delivered on time and within budget, ensuring maximum operational efficiency." 
                   : "تم التسليم بنجاح في الوقت المحدد وفي حدود الميزانية، مما يضمن أقصى قدر من الكفاءة التشغيلية."}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;