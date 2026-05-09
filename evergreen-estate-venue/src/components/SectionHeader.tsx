import { motion } from 'motion/react';

interface SectionHeaderProps {
  label: string;
  title: string;
  className?: string;
}

export const SectionHeader = ({ label, title, className = "" }: SectionHeaderProps) => {
  return (
    <div className={`space-y-3 mb-16 ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="inline-block px-3 py-1 rounded-md bg-white/5 border border-white/10 mb-4"
      >
        <h3 className="text-[9px] uppercase tracking-[0.4em] font-semibold text-white/50">
          {label}
        </h3>
      </motion.div>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.8 }}
        className="text-4xl md:text-6xl font-serif text-white leading-tight"
      >
        {title}
      </motion.h2>
    </div>
  );
};
