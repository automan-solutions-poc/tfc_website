/* PortfolioGrid (Commented Out)
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../constants/data';

export default function PortfolioGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {PORTFOLIO_ITEMS.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="group relative overflow-hidden rounded-2xl md:rounded-3xl aspect-[3/2] glass-noir border-0"
        >
          <img 
            src={item.image} 
            alt={item.title} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-300"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
          <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 flex justify-between items-end">
            <div>
              <span className="text-gold text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1 md:mb-2 block">{item.category}</span>
              <h3 className="text-xl md:text-2xl font-serif text-white">{item.title}</h3>
            </div>
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gold flex items-center justify-center text-charcoal opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
              <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
*/

