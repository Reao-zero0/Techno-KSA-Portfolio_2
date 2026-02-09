import React, { createContext, useContext, useState, useEffect } from 'react';
import { Locale, Translation } from '../types';

const translations: Record<Locale, Translation> = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
      cta: "Request Consultation"
    },
    hero: {
      slogan_1: "Your First Partner in",
      slogan_2: "Production Sustainability",
      sub: "Providing world-class industrial automation and maintenance solutions across Saudi Arabia.",
      cta_primary: "Explore Services",
      cta_secondary: "Contact Us"
    },
    stats: {
      experience: "Years Experience",
      factories: "Factories Served",
      projects: "Projects Completed",
      efficiency: "Efficiency Increase"
    },
    testimonials: {
      title: "Client Testimonials",
      subtitle: "What industry leaders say about working with Techno KSA.",
      items: [
        {
          name: "Eng. Ahmed Al-Otaibi",
          role: "Plant Manager, Riyadh Plastics",
          content: "Techno KSA transformed our production line. Their preventive maintenance schedule reduced our downtime by 40% in the first year."
        },
        {
          name: "Sarah Johnson",
          role: "Operations Director, Dairy Co.",
          content: "The level of technical expertise they brought to our automation upgrade was impressive. Truly world-class standards."
        },
        {
          name: "Eng. Faisal Al-Saud",
          role: "Technical Lead, Cement Group",
          content: "Reliable, fast, and professional. Their emergency support team saved us during a critical failure."
        }
      ]
    },
    faq: {
      title: "Common Questions",
      subtitle: "Information about our services, support, and operations.",
      items: [
        {
          question: "What is your typical response time for emergency support?",
          answer: "For contracted clients, we guarantee a response time within 4 hours. For standard inquiries, we respond within 24 business hours."
        },
        {
          question: "Where do you source your spare parts?",
          answer: "We have direct partnerships with major global manufacturers including Siemens, ABB, Schneider Electric, and Omron to ensure 100% authentic parts."
        },
        {
          question: "Do you provide warranty on installation services?",
          answer: "Yes, all our installation and upgrade projects come with a standard 1-year warranty on workmanship, in addition to the manufacturer's warranty on parts."
        },
        {
          question: "Can you upgrade old production lines?",
          answer: "Absolutely. We specialize in retrofitting legacy systems with modern PLCs and SCADA systems to improve efficiency without replacing the entire mechanical line."
        }
      ]
    },
    contact: {
      title: "Get in Touch",
      subtitle: "Select the purpose of your inquiry below.",
      tabs: {
        consultation: "General Consultation",
        service: "Service Request",
        careers: "Job Application"
      },
      labels: {
        name: "Full Name",
        email: "Email Address",
        phone: "Phone Number",
        serviceType: "Service Type",
        message: "Message Details",
        cv: "Upload CV (PDF)",
        upload: "Choose File"
      },
      submit: "Send Request",
      success: "Request Sent Successfully! We will contact you soon."
    },
    serviceDetail: {
      back: "Back to Services",
      features: "Key Features",
      cta: "Request This Service"
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "خدماتنا",
      projects: "المشاريع",
      contact: "اتصل بنا",
      cta: "اطلب استشارة"
    },
    hero: {
      slogan_1: "شريكك الأول في",
      slogan_2: "استدامة الإنتاج",
      sub: "نقدم حلولاً عالمية في الأتمتة الصناعية والصيانة في جميع أنحاء المملكة العربية السعودية.",
      cta_primary: "تصفح خدماتنا",
      cta_secondary: "تواصل معنا"
    },
    stats: {
      experience: "سنوات خبرة",
      factories: "مصنع تم خدمته",
      projects: "مشروع مكتمل",
      efficiency: "زيادة في الكفاءة"
    },
    testimonials: {
      title: "آراء العملاء",
      subtitle: "ماذا يقول قادة الصناعة عن العمل مع تكنو السعودية.",
      items: [
        {
          name: "م. أحمد العتيبي",
          role: "مدير المصنع، بلاستيك الرياض",
          content: "تكنو السعودية أحدثت تحولاً في خط إنتاجنا. جدول الصيانة الوقائية الخاص بهم قلل من وقت التوقف لدينا بنسبة 40% في السنة الأولى."
        },
        {
          name: "سارة جونسون",
          role: "مدير العمليات، شركة الألبان",
          content: "مستوى الخبرة التقنية التي قدموها في تحديث الأتمتة لدينا كان مبهراً. معايير عالمية حقاً."
        },
        {
          name: "م. فيصل آل سعود",
          role: "قائد تقني، مجموعة الأسمنت",
          content: "موثوقون، سريعون، ومحترفون. فريق دعم الطوارئ لديهم أنقذنا خلال عطل حرج."
        }
      ]
    },
    faq: {
      title: "الأسئلة الشائعة",
      subtitle: "معلومات حول خدماتنا، الدعم، والعمليات.",
      items: [
        {
          question: "ما هي مدة الاستجابة النموذجية لدعم الطوارئ؟",
          answer: "للعملاء المتعاقدين، نضمن وقت استجابة خلال 4 ساعات. للاستفسارات العادية، نرد خلال 24 ساعة عمل."
        },
        {
          question: "من أين تستوردون قطع الغيار؟",
          answer: "لدينا شراكات مباشرة مع كبرى الشركات المصنعة العالمية بما في ذلك Siemens و ABB و Schneider Electric و Omron لضمان قطع أصلية 100%."
        },
        {
          question: "هل تقدمون ضماناً على خدمات التركيب؟",
          answer: "نعم، تأتي جميع مشاريع التركيب والتحديث لدينا مع ضمان قياسي لمدة عام واحد على العمل، بالإضافة إلى ضمان الشركة المصنعة على القطع."
        },
        {
          question: "هل يمكنكم تحديث خطوط الإنتاج القديمة؟",
          answer: "بالتأكيد. نحن متخصصون في تحديث الأنظمة القديمة (Retrofitting) بأحدث أنظمة PLC و SCADA لتحسين الكفاءة دون استبدال الخط الميكانيكي بالكامل."
        }
      ]
    },
    contact: {
      title: "تواصل معنا",
      subtitle: "اختر الغرض من تواصلك معنا في الأسفل.",
      tabs: {
        consultation: "استشارة عامة",
        service: "طلب خدمة",
        careers: "طلب توظيف"
      },
      labels: {
        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        phone: "رقم الجوال",
        serviceType: "نوع الخدمة",
        message: "تفاصيل الرسالة",
        cv: "إرفاق السيرة الذاتية (PDF)",
        upload: "اختر ملف"
      },
      submit: "إرسال الطلب",
      success: "تم إرسال الطلب بنجاح! سنتواصل معك قريباً."
    },
    serviceDetail: {
      back: "عودة للخدمات",
      features: "المميزات الرئيسية",
      cta: "اطلب هذه الخدمة"
    }
  }
};

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translation;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>('en');

  useEffect(() => {
    const saved = localStorage.getItem('techno-locale') as Locale;
    if (saved) setLocale(saved);
  }, []);

  const handleSetLocale = (l: Locale) => {
    setLocale(l);
    localStorage.setItem('techno-locale', l);
  };

  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ 
      locale, 
      setLocale: handleSetLocale, 
      t: translations[locale],
      dir
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};