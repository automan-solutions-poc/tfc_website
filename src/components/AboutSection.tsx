import { motion } from 'motion/react';
import { Award, Users, Clapperboard, Camera } from 'lucide-react';
import { SectionTitle } from './UI';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-24 px-4 md:px-12 bg-black relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      
      <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-[4/5] rounded-sm overflow-hidden border border-white/10"
        >
          <img 
            src="https://picsum.photos/seed/bts/800/1000" 
            alt="Behind the Scenes" 
            className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-1000 opacity-60 hover:opacity-100"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          
          {/* Viewfinder Overlay */}
          <div className="absolute inset-4 md:inset-8 border border-white/20 pointer-events-none">
            <div className="absolute top-0 left-0 w-3 h-3 md:w-4 md:h-4 border-t-2 border-l-2 border-gold" />
            <div className="absolute top-0 right-0 w-3 h-3 md:w-4 md:h-4 border-t-2 border-r-2 border-gold" />
            <div className="absolute bottom-0 left-0 w-3 h-3 md:w-4 md:h-4 border-b-2 border-l-2 border-gold" />
            <div className="absolute bottom-0 right-0 w-3 h-3 md:w-4 md:h-4 border-b-2 border-r-2 border-gold" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 md:w-8 h-px bg-gold/50" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 md:h-8 w-px bg-gold/50" />
          </div>

          <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12">
            <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
              <Clapperboard className="text-gold w-5 h-5 md:w-6 md:h-6" />
              <span className="hollywood-title !text-lg">THE CREW</span>
            </div>
            <p className="text-white/60 max-w-xs uppercase tracking-widest text-[8px] md:text-[10px] leading-loose">
              A dedicated team of 5-6 professionals including Cinematographers, Editors, and Designers.
            </p>
          </div>
        </motion.div>

        <div>
          <SectionTitle subtitle="Behind The Scenes">The Production House</SectionTitle>
          
          <div className="space-y-8 md:space-y-12">
            <p className="text-xl md:text-2xl font-serif italic text-white/80 leading-relaxed">
              "We don't just capture moments; we construct legacies. Every frame is a deliberate choice in the narrative of your brand."
            </p>
            
            <div className="grid gap-6 md:gap-8">
              <div className="flex gap-4 md:gap-6 group">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-gold transition-colors">
                  <Award className="text-gold w-6 h-6 md:w-7 md:h-7" />
                </div>
                <div>
                  <h4 className="hollywood-title !text-xs md:!text-sm mb-1 md:mb-2">Our Mission</h4>
                  <p className="text-white/40 text-[10px] md:text-xs uppercase tracking-widest leading-relaxed">To produce high-quality content and smart marketing strategies that help brands build strong, lasting impressions.</p>
                </div>
              </div>

              <div className="flex gap-4 md:gap-6 group">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-gold transition-colors">
                  <Camera className="text-gold w-6 h-6 md:w-7 md:h-7" />
                </div>
                <div>
                  <h4 className="hollywood-title !text-xs md:!text-sm mb-1 md:mb-2">The Director</h4>
                  <p className="text-white/40 text-[10px] md:text-xs uppercase tracking-widest leading-relaxed">Led by CEO Mr. Shubham Bhagat, our vision is to redefine the visual landscape of Nashik and beyond.</p>
                </div>
              </div>
            </div>

            <div className="pt-6 md:pt-8 flex gap-8 md:gap-12">
              <div className="flex flex-col">
                <span className="text-gold text-3xl md:text-4xl font-hollywood">10+</span>
                <span className="cinematic-text !text-[6px] md:!text-[7px] mt-1 md:mt-2">Years of Vision</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white text-3xl md:text-4xl font-hollywood">24/7</span>
                <span className="cinematic-text !text-[6px] md:!text-[7px] mt-1 md:mt-2">Production Cycle</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


