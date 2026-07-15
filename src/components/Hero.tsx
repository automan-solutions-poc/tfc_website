import { motion } from 'motion/react';
import { ArrowUpRight, Play, Film } from 'lucide-react';
import Camera3D from './Camera3D';

export default function Hero() {
  return (
    <section className="relative pt-32 md:pt-40 pb-12 md:pb-20 px-4 md:px-12 overflow-hidden min-h-screen flex flex-col justify-center bg-black">
      {/* Hollywood Light Beams */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150vw] h-[100vh] pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ rotate: [10, 20, 10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/4 w-[1px] md:w-[2px] h-[200%] bg-gradient-to-b from-gold/40 via-gold/10 to-transparent blur-md origin-top" 
        />
        <motion.div 
          animate={{ rotate: [-10, -20, -10] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-1/4 w-[1px] md:w-[2px] h-[200%] bg-gradient-to-b from-gold/40 via-gold/10 to-transparent blur-md origin-top" 
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* <div className="mb-6 md:mb-8 flex items-center gap-4">
            <div className="w-8 md:w-12 h-px bg-gold" />
            <span className="hollywood-title !text-[8px] md:!text-[10px] !tracking-[0.5em] md:!tracking-[1em] text-gold/80">A SHUBHAM BHAGAT FILM</span>
          </div> */}

          <h1 className="text-5xl md:text-7xl lg:text-[10rem] font-hollywood leading-[0.9] md:leading-[0.8] mb-8 md:mb-12 tracking-tight md:tracking-[-0.05em] text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            THE <br />
            <span className="text-gold italic font-serif">FILMING</span> <br />
            COMPANY
          </h1>

          <div className="flex flex-col gap-6 md:gap-8 mb-10 md:mb-12">
            <p className="text-base md:text-xl lg:text-2xl text-white/80 font-display uppercase tracking-[0.2em] md:tracking-[0.3em] max-w-lg leading-relaxed border-l-2 border-gold/30 pl-4 md:pl-6">
              Impactful storytelling through video production and strategic marketing.
            </p>
            
            <div className="flex items-center gap-4 md:gap-6">
              <div className="flex -space-x-3 md:-space-x-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-black bg-charcoal flex items-center justify-center overflow-hidden">
                    <img src={`https://picsum.photos/seed/crew${i}/100/100`} alt="Crew" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <span className="cinematic-text !text-[6px] md:!text-[8px]">Starring The TFC Crew</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 md:gap-8 items-center">
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "#fff" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-gold text-black px-8 md:px-12 py-4 md:py-6 rounded-sm text-[10px] md:text-xs font-hollywood font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] transition-all shadow-[0_0_50px_rgba(197,160,89,0.3)] flex items-center justify-center gap-4"
            >
              <Play size={16} fill="currentColor" /> Play Feature
            </motion.button>
            
            <button className="w-full sm:w-auto group flex items-center justify-center gap-4 text-white/60 hover:text-gold transition-colors">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold transition-colors">
                <Film size={18} />
              </div>
              <span className="cinematic-text !text-[8px] md:!text-[10px]">Production Notes</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 30 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative perspective-2000 hidden lg:block"
        >
          {/* Projector Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gold/5 blur-[120px] rounded-full animate-pulse" />
          
          <div className="relative z-10 transform-gpu">
            <Camera3D />
          </div>
          
          {/* Floating UI Elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass-noir p-6 rounded-sm border-gold/20"
          >
            <span className="cinematic-text !text-[8px] block mb-2">Lens Status</span>
            <div className="flex gap-2">
              <div className="w-1 h-4 bg-gold" />
              <div className="w-1 h-4 bg-gold" />
              <div className="w-1 h-4 bg-gold/20" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Credits Marquee */}
      <div className="absolute bottom-6 md:bottom-10 left-0 w-full overflow-hidden opacity-40 whitespace-nowrap">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="inline-block"
        >
          {[...Array(4)].map((_, i) => (
            <span key={i} className="hollywood-title !text-[6px] md:!text-[8px] mx-10 md:mx-20">
              DIRECTED BY SHUBHAM BHAGAT • CINEMATOGRAPHY BY TFC CREW • EDITED BY THE FILMING COMPANY • PRODUCED IN NASHIK • SOUND BY TFC AUDIO • VISUAL EFFECTS BY TFC DIGITAL
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


