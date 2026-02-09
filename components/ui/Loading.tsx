import React from 'react';

const Loading: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#0F172A]">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-700 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute top-4 left-4 w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-luxury rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default Loading;