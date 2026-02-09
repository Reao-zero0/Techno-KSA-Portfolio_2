import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { useLanguage } from '../../lib/i18n';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { dir } = useLanguage();

  return (
    <div dir={dir} className="min-h-screen flex flex-col font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Header />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;