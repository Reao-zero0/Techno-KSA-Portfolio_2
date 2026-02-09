export type Locale = 'en' | 'ar';

export interface Service {
  id: string;
  title_en: string;
  title_ar: string;
  desc_en: string;
  desc_ar: string;
  content_en: string; // Detailed content
  content_ar: string;
  features_en: string[];
  features_ar: string[];
  image: string;
  icon: string;
}

export interface Project {
  id: string;
  title_en: string;
  title_ar: string;
  category_en: string;
  category_ar: string;
  image: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Translation {
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    contact: string;
    cta: string;
  };
  hero: {
    slogan_1: string;
    slogan_2: string;
    sub: string;
    cta_primary: string;
    cta_secondary: string;
  };
  stats: {
    experience: string;
    factories: string;
    projects: string;
    efficiency: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: Testimonial[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: FAQItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    tabs: {
      consultation: string;
      service: string;
      careers: string;
    };
    labels: {
      name: string;
      email: string;
      phone: string;
      serviceType: string;
      message: string;
      cv: string;
      upload: string;
    };
    submit: string;
    success: string;
  };
  serviceDetail: {
    back: string;
    features: string;
    cta: string;
  };
}