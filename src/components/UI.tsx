import { motion } from 'motion/react';

export const SectionTitle = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-16">
    {subtitle && (
      <motion.span 
        initial={{ opacity: 0, letterSpacing: "0.2em" }}
        whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
        viewport={{ once: true }}
        className="cinematic-text block mb-4"
      >
        {subtitle}
      </motion.span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-5xl md:text-7xl font-serif tracking-tighter text-white"
    >
      {children}
    </motion.h2>
    <div className="h-px w-24 bg-gold mt-6 shadow-[0_0_10px_rgba(197,160,89,0.5)]" />
  </div>
);

export const GlassCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <motion.div 
    whileHover={{ y: -10, scale: 1.02 }}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`glass-noir p-8 rounded-sm relative overflow-hidden group transition-all duration-500 ${className}`}
  >
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    
    {/* Film Strip Detail */}
    <div className="absolute right-4 top-0 bottom-0 w-1 flex flex-col justify-around opacity-10">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="w-1 h-1 bg-white rounded-full" />
      ))}
    </div>

    <div className="relative z-10">
      {children}
    </div>
  </motion.div>
);
