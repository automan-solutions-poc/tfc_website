import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { Camera } from 'lucide-react';

export default function CinemaLayout({ children }: { children: React.ReactNode }) {
  const [loadingStage, setLoadingStage] = useState<'countdown' | 'logo' | 'complete'>('countdown');
  const [count, setCount] = useState(5);
  const location = useLocation();

  useEffect(() => {
    if (loadingStage === 'countdown') {
      if (count > 0) {
        const timer = setTimeout(() => setCount(prev => prev - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => setLoadingStage('logo'), 500);
        return () => clearTimeout(timer);
      }
    } else if (loadingStage === 'logo') {
      const timer = setTimeout(() => setLoadingStage('complete'), 2500);
      return () => clearTimeout(timer);
    }
  }, [count, loadingStage]);

  const isLoaded = loadingStage === 'complete';

  return (
    <>
      <AnimatePresence mode="wait">
        {!isLoaded && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center overflow-hidden touch-none"
          >
            {/* Cinematic Light Rays (Background) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300%] h-[300%] opacity-20"
                style={{
                  background: 'conic-gradient(from 0deg, transparent, rgba(197, 160, 89, 0.3), transparent 10%, transparent 20%, rgba(197, 160, 89, 0.1), transparent 30%)'
                }}
              />
            </div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-center relative z-[60] px-6"
            >
              {/* The Countdown Reel */}
              <AnimatePresence mode="wait">
                {loadingStage === 'countdown' ? (
                  <motion.div
                    key="countdown-reel"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.5, filter: "blur(20px)" }}
                    transition={{ duration: 0.8 }}
                    className="mb-16 relative flex items-center justify-center"
                  >
                    {/* Outer Spinning Reels */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="absolute w-40 h-40 md:w-56 md:h-56 border border-gold/10 rounded-full"
                    />
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                      className="absolute w-36 h-36 md:w-48 md:h-48 border border-gold/20 rounded-full"
                    />
                    
                    <div className="w-28 h-28 md:w-36 md:h-36 border-4 border-gold rounded-full flex items-center justify-center relative overflow-hidden bg-black shadow-[0_0_60px_rgba(197,160,89,0.3)]">
                      {/* Scanning Beam */}
                      <motion.div
                        animate={{ y: ["-100%", "100%"] }}
                        transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
                        className="absolute w-full h-[3px] bg-gold/60 z-10"
                      />
                      
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={count}
                          initial={{ opacity: 0, scale: 2, rotate: -10 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0.5, rotate: 10 }}
                          transition={{ duration: 0.3 }}
                          className="text-gold text-5xl md:text-7xl font-hollywood relative z-0"
                        >
                          {count > 0 ? count : "●"}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="logo-reveal"
                    initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="mb-16"
                  >
                    <div className="flex flex-col items-center">
                      <motion.div
                        animate={{ 
                          boxShadow: ["0 0 20px rgba(197,160,89,0.2)", "0 0 50px rgba(197,160,89,0.5)", "0 0 20px rgba(197,160,89,0.2)"]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mb-8"
                      >
                        <Camera className="text-black" size={40} />
                      </motion.div>
                      <h1 className="hollywood-title text-3xl md:text-5xl lg:text-7xl tracking-[0.8em] md:tracking-[1.2em] text-white">
                        THE FILMING <span className="text-gold">COMPANY</span>
                      </h1>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col items-center"
              >
                <div className="flex items-center gap-4 md:gap-8 mb-8">
                  <div className="h-px w-12 md:w-24 bg-gold/20" />
                  <span className="cinematic-text !text-[8px] md:!text-[10px] tracking-[0.5em]">A NASHIK MEDIA HOUSE PRODUCTION</span>
                  <div className="h-px w-12 md:w-24 bg-gold/20" />
                </div>

                {/* Loading Progress Bar */}
                <div className="w-48 md:w-64 h-[2px] bg-white/10 rounded-full overflow-hidden mb-8">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 8, ease: "linear" }}
                    className="h-full bg-gold shadow-[0_0_10px_#C5A059]"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.05, color: "#C5A059" }}
                  onClick={() => setLoadingStage('complete')}
                  className="cinematic-text !text-[10px] border border-white/10 px-6 py-2 rounded-full hover:bg-white/5 transition-all tracking-[0.3em] uppercase"
                >
                  Skip Intro
                </motion.button>
              </motion.div>
            </motion.div>
            
            {/* Shutter Close Effect (Final Wipe) */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 0 }}
              exit={{ scaleY: 1 }}
              transition={{ duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
              className="absolute inset-0 bg-charcoal origin-top z-50 pointer-events-none"
            />
          </motion.div>
        )}
      </AnimatePresence>


      <div className="relative min-h-screen bg-black">
        {/* Cinematic Overlays */}
        {/* <div className="letterbox top-0 h-[6vh] md:h-[10vh]" />
        <div className="letterbox bottom-0 h-[6vh] md:h-[10vh]" /> */}
        <div className="film-grain" />
        <div className="vignette" />
        
        {/* Lens Flares */}
        <div className="lens-flare top-[15%] -left-[15%] opacity-20 md:opacity-30" />
        <div className="lens-flare bottom-[25%] -right-[15%] opacity-20 md:opacity-30 rotate-[165deg]" />

        {/* Scene Transition Wrapper */}
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
            animate={{ opacity: isLoaded ? 1 : 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}



