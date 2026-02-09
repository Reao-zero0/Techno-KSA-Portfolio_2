import { Service, Project } from '../types';

export const servicesData: Service[] = [
  {
    id: "maintenance",
    title_ar: "صيانة خطوط الإنتاج",
    title_en: "Production Line Maintenance",
    desc_ar: "صيانة وقائية وعلاجية لضمان استمرارية العمل دون توقف.",
    desc_en: "Preventive and corrective maintenance to ensure continuous operation without downtime.",
    content_ar: "نقدم برامج صيانة شاملة مصممة خصيصًا لتقليل وقت التوقف عن العمل وزيادة عمر المعدات الافتراضي. يعتمد نهجنا على التحليل التنبئي والفحص الدوري الدقيق لجميع الأجزاء الميكانيكية والكهربائية.",
    content_en: "We provide comprehensive maintenance programs specifically designed to minimize downtime and extend equipment lifespan. Our approach relies on predictive analysis and rigorous periodic inspection of all mechanical and electrical components.",
    features_ar: ["صيانة وقائية مجدولة", "تحليل الاهتزازات والحرارة", "إصلاح الأعطال الطارئة 24/7", "إدارة مخزون قطع الغيار"],
    features_en: ["Scheduled Preventive Maintenance", "Vibration & Thermal Analysis", "24/7 Emergency Repairs", "Spare Parts Inventory Management"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000",
    icon: "Wrench"
  },
  {
    id: "installation",
    title_ar: "تركيب وتجهيز المعدات",
    title_en: "Equipment Installation",
    desc_ar: "تركيب الماكينات الحديثة وفق المعايير العالمية.",
    desc_en: "Installation of modern machinery according to international standards.",
    content_ar: "يتولى فريقنا الهندسي تركيب خطوط الإنتاج الجديدة وتشغيلها التجريبي. نضمن التثبيت الصحيح والمعايرة الدقيقة لضمان أعلى مستويات الأداء منذ اليوم الأول.",
    content_en: "Our engineering team handles the installation and commissioning of new production lines. We ensure proper mounting and precise calibration to guarantee peak performance from day one.",
    features_ar: ["تخطيط الموقع والمساحة", "التركيب الميكانيكي والكهربائي", "المعايرة واختبار الأداء", "تدريب المشغلين"],
    features_en: ["Site & Layout Planning", "Mechanical & Electrical Installation", "Calibration & Performance Testing", "Operator Training"],
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=1000",
    icon: "Settings"
  },
  {
    id: "protection",
    title_ar: "اختبار أنظمة الحماية",
    title_en: "Protection Systems Testing",
    desc_ar: "فحص دقيق لأجهزة الحماية لضمان سلامة المصنع والعاملين.",
    desc_en: "Precise testing of protection devices to ensure plant and worker safety.",
    content_ar: "السلامة هي أولويتنا. نقوم باختبار قواطع الدوائر، والمرحلات (Relays)، وأنظمة الطوارئ لضمان استجابتها السريعة في حالات الخطر، مما يحمي الأرواح والممتلكات.",
    content_en: "Safety is our priority. We test circuit breakers, relays, and emergency systems to ensure rapid response in hazardous situations, protecting both lives and assets.",
    features_ar: ["اختبار القواطع الكهربائية", "فحص أنظمة الإنذار", "تحليل جودة الطاقة", "شهادات المطابقة للمواصفات"],
    features_en: ["Circuit Breaker Testing", "Alarm System Inspection", "Power Quality Analysis", "Compliance Certification"],
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1000",
    icon: "ShieldCheck"
  },
  {
    id: "supply",
    title_ar: "توريد قطع الغيار الصناعية",
    title_en: "Industrial Spare Parts Supply",
    desc_ar: "توفير قطع غيار أصلية من كبرى الشركات العالمية.",
    desc_en: "Supply of original spare parts from major global companies.",
    content_ar: "بفضل شبكة علاقاتنا العالمية، نوفر قطع الغيار الأصلية والمكونات الإلكترونية النادرة بأسرع وقت ممكن لضمان عدم توقف خطوط الإنتاج لديكم.",
    content_en: "Thanks to our global network, we supply original spare parts and rare electronic components as quickly as possible to ensure your production lines never stop.",
    features_ar: ["شراكات مع Siemens, ABB, Schneider", "شحن سريع وجوي", "ضمان الأصالة 100%", "استشارات فنية للبدائل"],
    features_en: ["Partnerships with Siemens, ABB, Schneider", "Fast & Air Freight Shipping", "100% Authenticity Guarantee", "Technical Consultation for Alternatives"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000",
    icon: "Package"
  }
];

export const projectsData: Project[] = [
  {
    id: "1",
    title_en: "Al-Marai Production Line Upgrade",
    title_ar: "تحديث خط إنتاج المراعي",
    category_en: "Automation",
    category_ar: "أتمتة صناعية",
    image: "https://images.unsplash.com/photo-1595844838634-11494e07374c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "2",
    title_en: "Sabic Safety Systems Overhaul",
    title_ar: "تجديد أنظمة السلامة في سابك",
    category_en: "Maintenance",
    category_ar: "صيانة",
    image: "https://images.unsplash.com/photo-1565514020126-218227b6c596?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "3",
    title_en: "Riyadh Cement Factory Setup",
    title_ar: "تجهيز مصنع أسمنت الرياض",
    category_en: "Installation",
    category_ar: "تركيبات",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&q=80&w=800"
  }
];

export const companyStats = {
  experience: "15+",
  factories: "50+",
  projects: "120+",
  efficiency: "35%"
};