import { motion } from 'motion/react';
import { ChevronRight, Palette, Mic, Video, Camera, Megaphone, Calendar, LucideIcon, PlayCircle } from 'lucide-react';
import { Service } from '../types';
import { GlassCard } from './UI';

const ICON_MAP: Record<string, LucideIcon> = {
  Palette,
  Mic,
  Video,
  Camera,
  Megaphone,
  Calendar
};

interface ServiceCardProps {
  service: Service;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = ICON_MAP[service.icon] || Video;

  return (
    <GlassCard className="!p-0 group">
      <div className="relative aspect-[16/10] md:aspect-video overflow-hidden">
        <img 
          src={`https://picsum.photos/seed/service${index}/800/450`} 
          alt={service.title} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-40 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        
        <div className="absolute top-3 left-3 md:top-4 md:left-4 flex items-center gap-2">
          <span className="cinematic-text !text-[6px] md:!text-[8px] bg-gold/20 backdrop-blur-md px-2 py-1 rounded">SCENE {index + 1}</span>
          <span className="cinematic-text !text-[6px] md:!text-[8px] bg-white/10 backdrop-blur-md px-2 py-1 rounded">24 FPS</span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <PlayCircle className="text-gold w-10 h-10 md:w-12 md:h-12" />
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20">
            <Icon className="text-gold w-5 h-5 md:w-6 md:h-6" />
          </div>
          <h3 className="hollywood-title !text-base md:!text-lg !tracking-[0.2em]">{service.title}</h3>
        </div>
        
        {service.items.length > 0 && (
          <ul className="space-y-2 md:space-y-3 text-white/50 mb-4 md:mb-6">
            {service.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 md:gap-3 text-[10px] md:text-xs uppercase tracking-widest leading-relaxed">
                <ChevronRight className="text-gold shrink-0 mt-0.5 w-3 h-3 md:w-3.5 md:h-3.5" /> {item}
              </li>
            ))}
          </ul>
        )}

        {service.subsections && (
          <div className="grid grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6 pt-4 md:pt-6 border-t border-white/5">
            {service.subsections.map((sub, idx) => (
              <div key={idx}>
                <h4 className="cinematic-text !text-[6px] md:!text-[7px] mb-2 md:mb-3">{sub.title}</h4>
                <ul className="text-[8px] md:text-[9px] space-y-1 md:space-y-2 text-white/30 uppercase tracking-tighter">
                  {sub.items.map((item, sIdx) => (
                    <li key={sIdx} className="hover:text-gold transition-colors cursor-default">• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </GlassCard>
  );
}


