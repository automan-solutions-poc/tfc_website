import { 
  Palette, Video, Camera, 
  FileText, TrendingUp, Share2, BarChart, Star, 
  Globe, Newspaper, UserPlus, Package, User, MapPin, 
  LucideIcon, PlayCircle 
} from 'lucide-react';
import { Service } from '../types';
import { GlassCard } from './UI';

const ICON_MAP: Record<string, LucideIcon> = {
  Palette,
  Video,
  Camera,
  FileText,
  TrendingUp,
  Share2,
  BarChart,
  Star,
  Globe,
  Newspaper,
  UserPlus,
  Package,
  User,
  MapPin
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
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-300 opacity-40 group-hover:opacity-100"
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

        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20 shrink-0">
              <Icon className="text-gold w-4 h-4 md:w-5 md:h-5" />
            </div>
            <h3 className="hollywood-title !text-sm md:!text-base !tracking-[0.2em]">{service.title}</h3>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}


