import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface Props {
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

const SectionHeading: React.FC<Props> = ({ title, subtitle, className, align = 'center' }) => {
  return (
    <div className={cn('mb-12 relative z-10', className, {
      'text-center': align === 'center',
      'text-left rtl:text-right': align === 'left',
      'text-right rtl:text-left': align === 'right'
    })}>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-5xl font-heading font-bold text-white mb-4 uppercase tracking-wider"
      >
        <span className="text-luxury mr-2">/</span>
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-400 max-w-2xl mx-auto text-lg"
        >
          {subtitle}
        </motion.p>
      )}
      <div className={cn("h-1 w-24 bg-gradient-to-r from-blue-500 to-transparent mt-6 rounded-full", {
        'mx-auto': align === 'center',
        'ml-0 rtl:ml-auto rtl:mr-0': align === 'left',
        'ml-auto mr-0 rtl:ml-0 rtl:mr-auto': align === 'right'
      })} />
    </div>
  );
};

export default SectionHeading;