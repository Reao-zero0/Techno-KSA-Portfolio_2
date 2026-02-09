import React, { useState } from 'react';
import { useLanguage } from '../lib/i18n';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { Mail, Phone, MapPin, Send, Briefcase, Wrench, MessageSquare, UploadCloud, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { servicesData } from '../data/content';
import { cn } from '../lib/utils';

type TabType = 'consultation' | 'service' | 'careers';

const Contact: React.FC = () => {
  const { t, locale, dir } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>('consultation');
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [fileName, setFileName] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    // Simulate API call (This is where you would connect to a backend)
    setTimeout(() => {
      setFormState('success');
      setFileName('');
    }, 1500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const TabButton = ({ id, label, icon: Icon }: { id: TabType, label: string, icon: any }) => (
    <button
      onClick={() => { setActiveTab(id); setFormState('idle'); }}
      className={cn(
        "flex items-center gap-2 px-6 py-4 transition-all duration-300 border-b-2 font-heading font-bold text-sm md:text-base whitespace-nowrap",
        activeTab === id 
          ? "border-blue-500 text-blue-400 bg-slate-800/50" 
          : "border-transparent text-slate-400 hover:text-white hover:bg-slate-800/30"
      )}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#0F172A] pb-20">
      <div className="h-64 bg-slate-900 relative flex items-center justify-center overflow-hidden border-b border-slate-800">
         <div className="absolute inset-0 bg-luxury/5 opacity-20"></div>
         <h1 className="text-4xl md:text-5xl font-heading font-bold text-white relative z-10">
           {t.nav.contact}
         </h1>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Info (Left Side) */}
          <div className="lg:col-span-4">
            <SectionHeading 
              align="left"
              title={t.contact.title}
              subtitle={t.contact.subtitle}
              className="mb-8"
            />
            
            <div className="space-y-8 mt-12 bg-slate-900/50 p-6 rounded-xl border border-slate-800">
               <div className="flex items-start gap-4">
                 <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-blue-500 shrink-0 border border-slate-700">
                   <MapPin size={24} />
                 </div>
                 <div>
                   <h4 className="text-white font-bold text-lg mb-1">{locale === 'en' ? 'Our Office' : 'مكتبنا'}</h4>
                   <p className="text-slate-400 text-sm">Riyadh Industrial City, PO Box 12345<br/>Riyadh, Kingdom of Saudi Arabia</p>
                 </div>
               </div>

               <div className="flex items-start gap-4">
                 <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-blue-500 shrink-0 border border-slate-700">
                   <Phone size={24} />
                 </div>
                 <div>
                   <h4 className="text-white font-bold text-lg mb-1">{locale === 'en' ? 'Phone' : 'الهاتف'}</h4>
                   <p className="text-slate-400 text-sm" dir="ltr">+966 50 123 4567<br/>+966 11 234 5678</p>
                 </div>
               </div>

               <div className="flex items-start gap-4">
                 <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-blue-500 shrink-0 border border-slate-700">
                   <Mail size={24} />
                 </div>
                 <div>
                   <h4 className="text-white font-bold text-lg mb-1">{locale === 'en' ? 'Email' : 'البريد الإلكتروني'}</h4>
                   <p className="text-slate-400 text-sm">info@techno-ksa.com<br/>hr@techno-ksa.com</p>
                 </div>
               </div>
            </div>
          </div>

          {/* Forms Section (Right Side) */}
          <div className="lg:col-span-8">
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700 overflow-hidden min-h-[600px] flex flex-col">
                
                {/* Tabs Header */}
                <div className="flex overflow-x-auto border-b border-slate-700 scrollbar-hide">
                    <TabButton id="consultation" label={t.contact.tabs.consultation} icon={MessageSquare} />
                    <TabButton id="service" label={t.contact.tabs.service} icon={Wrench} />
                    <TabButton id="careers" label={t.contact.tabs.careers} icon={Briefcase} />
                </div>

                {/* Tab Content */}
                <div className="p-6 md:p-8 flex-grow relative">
                    {formState === 'success' ? (
                         <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="h-full flex flex-col items-center justify-center text-center py-12"
                         >
                            <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
                            <CheckCircleIcon size={40} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">{t.contact.success}</h3>
                            <p className="text-slate-400 mb-8 max-w-md">
                            {locale === 'en' 
                                ? "Your request has been securely stored in our database. Our team will review it and respond within 24 hours." 
                                : "تم تخزين طلبك بشكل آمن في قاعدة بياناتنا. سيقوم فريقنا بمراجعته والرد عليك خلال 24 ساعة."}
                            </p>
                            <Button onClick={() => setFormState('idle')} variant="outline">
                            {locale === 'en' ? "Send Another Request" : "إرسال طلب آخر"}
                            </Button>
                        </motion.div>
                    ) : (
                        <AnimatePresence mode="wait">
                            <motion.form
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                onSubmit={handleSubmit} 
                                className="space-y-6 h-full flex flex-col"
                            >
                                {/* Common Fields */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-slate-300 text-sm font-bold mb-2">{t.contact.labels.name}</label>
                                        <input type="text" required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
                                    </div>
                                    <div>
                                        <label className="block text-slate-300 text-sm font-bold mb-2">{t.contact.labels.email}</label>
                                        <input type="email" required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
                                    </div>
                                </div>

                                {/* Dynamic Fields based on Tab */}
                                {activeTab === 'careers' && (
                                    <>
                                        <div>
                                            <label className="block text-slate-300 text-sm font-bold mb-2">{t.contact.labels.phone}</label>
                                            <input type="tel" required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
                                        </div>
                                        <div>
                                            <label className="block text-slate-300 text-sm font-bold mb-2">{t.contact.labels.cv}</label>
                                            <div className="relative">
                                                <input 
                                                    type="file" 
                                                    id="cv-upload" 
                                                    accept=".pdf,.doc,.docx" 
                                                    onChange={handleFileChange}
                                                    className="hidden" 
                                                    required 
                                                />
                                                <label 
                                                    htmlFor="cv-upload" 
                                                    className="flex items-center justify-between w-full bg-slate-900 border border-slate-700 border-dashed rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors"
                                                >
                                                    <span className="text-slate-400 text-sm truncate">
                                                        {fileName || t.contact.labels.upload}
                                                    </span>
                                                    <UploadCloud className="text-blue-500" size={20} />
                                                </label>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {activeTab === 'service' && (
                                    <div>
                                        <label className="block text-slate-300 text-sm font-bold mb-2">{t.contact.labels.serviceType}</label>
                                        <select className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none">
                                            {servicesData.map(s => (
                                                <option key={s.id} value={s.id}>{locale === 'en' ? s.title_en : s.title_ar}</option>
                                            ))}
                                            <option value="other">{locale === 'en' ? 'Other' : 'أخرى'}</option>
                                        </select>
                                    </div>
                                )}

                                {/* Message Field (Always present) */}
                                <div className="flex-grow">
                                    <label className="block text-slate-300 text-sm font-bold mb-2">
                                        {activeTab === 'careers' ? (locale === 'en' ? 'Cover Letter / Notes' : 'ملاحظات إضافية') : t.contact.labels.message}
                                    </label>
                                    <textarea 
                                        rows={activeTab === 'careers' ? 4 : 6}
                                        required
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none h-full max-h-[200px]"
                                    ></textarea>
                                </div>

                                <Button 
                                    type="submit" 
                                    variant="primary" 
                                    className="w-full mt-auto"
                                    disabled={formState === 'submitting'}
                                >
                                    {formState === 'submitting' ? (
                                        <span className="animate-pulse">...</span>
                                    ) : (
                                        <>
                                            {t.contact.submit} <Send size={18} />
                                        </>
                                    )}
                                </Button>
                            </motion.form>
                        </AnimatePresence>
                    )}
                </div>
            </div>
            
            <p className="text-slate-500 text-xs text-center mt-6">
                {locale === 'en' 
                    ? 'Note: This is a demo frontend. In a real application, form data would be sent to a secure backend API (e.g., Node.js, EmailJS, or Firebase).'
                    : 'ملاحظة: هذه واجهة أمامية تجريبية. في التطبيق الحقيقي، يتم إرسال بيانات النموذج إلى واجهة برمجية آمنة (Backend).'}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

// Helper icon
const CheckCircleIcon = ({ size }: { size: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default Contact;