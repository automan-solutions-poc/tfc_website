import { motion } from 'motion/react';
import { CLIENTS } from '../constants/data';

export default function ClientLogos() {
  // Get unique logos for the slider
  const uniqueLogos = Array.from(new Set(CLIENTS.map(c => c.logo))).slice(0, 6);

  return (
    <section className="py-16 px-6 md:px-12 border-y border-white/5 bg-black/10">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-white/40 text-xs uppercase tracking-[0.3em] mb-12">Trusted by Industry Leaders</p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {uniqueLogos.map((logo, idx) => (
            <motion.img 
              key={idx}
              whileHover={{ scale: 1.1, opacity: 1 }}
              src={logo} 
              alt="Client Logo" 
              className="h-8 md:h-12 object-contain"
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
