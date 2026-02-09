import React from 'react';
import { NavLink } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Home, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

const NotFound: React.FC = () => {
  const { locale } = useLanguage();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-[#0F172A] text-center px-4">
      <div className="mb-8 relative">
        <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"></div>
        <AlertTriangle size={80} className="text-luxury relative z-10" />
      </div>
      <h1 className="text-6xl font-heading font-bold text-white mb-4">404</h1>
      <h2 className="text-2xl text-slate-300 mb-8 font-heading">
        {locale === 'en' ? 'Page Not Found' : 'الصفحة غير موجودة'}
      </h2>
      <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
        {locale === 'en' 
          ? "The page you are looking for might have been removed, had its name changed, or is temporarily unavailable."
          : "الصفحة التي تبحث عنها قد تكون حذفت، أو تم تغيير اسمها، أو أنها غير متاحة مؤقتاً."}
      </p>
      <NavLink to="/">
        <Button variant="primary" size="lg">
          <Home size={20} />
          {locale === 'en' ? 'Back to Home' : 'العودة للرئيسية'}
        </Button>
      </NavLink>
    </div>
  );
};

export default NotFound;