import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Feature', path: '/' },
    { name: 'Gallery', path: '/portfolio' },
    { name: 'Tickets', path: '/contact' }
  ];

  return (
    <nav className="fixed top-6 md:top-12 w-full z-50 px-4 md:px-12 flex justify-between items-center pointer-events-none">
      <Link to="/" className="flex items-center gap-3 pointer-events-auto group">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-gold rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(197,160,89,0.4)] group-hover:scale-110 transition-transform">
          <Camera className="text-black" size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-lg md:text-xl font-serif font-bold tracking-tighter leading-none">TFC</span>
          <span className="cinematic-text !text-[6px] md:!text-[8px]">Est. Nashik</span>
        </div>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-12 pointer-events-auto bg-black/40 backdrop-blur-md px-10 py-4 rounded-full border border-white/5 shadow-2xl">
        {navLinks.map((item) => (
          <Link 
            key={item.name} 
            to={item.path} 
            className="relative group"
          >
            <span className={`cinematic-text transition-colors ${location.pathname === item.path ? 'text-gold' : 'hover:text-gold'}`}>
              {item.name}
            </span>
            {location.pathname === item.path && (
              <motion.div 
                layoutId="nav-underline"
                className="absolute -bottom-1 left-0 w-full h-px bg-gold shadow-[0_0_10px_rgba(197,160,89,0.8)]"
              />
            )}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4 pointer-events-auto">
        <Link 
          to="/contact" 
          className="hidden sm:block bg-gold text-black px-6 md:px-8 py-2 md:py-3 rounded-sm font-display font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs hover:bg-white transition-all shadow-[0_0_30px_rgba(197,160,89,0.3)]"
        >
          Book Now
        </Link>
        
        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden w-10 h-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-4 right-4 bg-black/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 pointer-events-auto md:hidden"
          >
            <div className="flex flex-col gap-8 items-center">
              {navLinks.map((item) => (
                <Link 
                  key={item.name} 
                  to={item.path} 
                  onClick={() => setIsOpen(false)}
                  className="cinematic-text !text-lg tracking-[0.3em]"
                >
                  {item.name}
                </Link>
              ))}
              <Link 
                to="/contact" 
                onClick={() => setIsOpen(false)}
                className="w-full text-center bg-gold text-black py-4 rounded-sm font-display font-bold uppercase tracking-[0.2em] text-xs"
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}


