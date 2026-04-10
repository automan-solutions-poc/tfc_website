import { Camera, Instagram, Video, Monitor, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../constants/data';

export default function Footer() {
  return (
    <footer className="relative bg-black pt-24 pb-12 px-6 md:px-12 border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-64 bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(197,160,89,0.3)] group-hover:scale-110 transition-transform">
                <Camera className="text-black" size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold tracking-tighter leading-none">TFC</span>
                <span className="cinematic-text !text-[8px]">The Filming Co.</span>
              </div>
            </Link>
            <p className="text-white/40 text-xs uppercase tracking-[0.2em] leading-loose">
              Nashik's premier media house specializing in cinematic storytelling, high-end video production, and strategic brand marketing.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, link: `https://instagram.com/${CONTACT_INFO.instagram.replace('@', '')}` },
                { icon: Video, link: '#' },
                { icon: Monitor, link: '#' }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 rounded-sm border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all bg-white/5"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="cinematic-text mb-8">Navigation</h4>
            <ul className="space-y-4">
              {[
                { name: 'Feature Presentation', path: '/' },
                { name: 'Client Gallery', path: '/portfolio' },
                { name: 'Box Office (Contact)', path: '/contact' },
                { name: 'Behind The Scenes', path: '/#about' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-white/50 hover:text-gold transition-colors text-xs uppercase tracking-widest flex items-center gap-2 group">
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="cinematic-text mb-8">Contact Studio</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start">
                <MapPin size={16} className="text-gold shrink-0" />
                <span className="text-white/50 text-[10px] uppercase tracking-widest leading-relaxed">
                  {CONTACT_INFO.address}
                </span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone size={16} className="text-gold shrink-0" />
                <span className="text-white/50 text-[10px] uppercase tracking-widest">
                  {CONTACT_INFO.phones[0]}
                </span>
              </li>
              <li className="flex gap-4 items-center">
                <Mail size={16} className="text-gold shrink-0" />
                <span className="text-white/50 text-[10px] uppercase tracking-widest">
                  {CONTACT_INFO.email}
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter/CTA Column */}
          <div className="glass-noir p-8 rounded-sm border-gold/10">
            <h4 className="cinematic-text mb-4">Join The Premiere</h4>
            <p className="text-white/40 text-[10px] uppercase tracking-widest mb-6 leading-relaxed">
              Subscribe to get notified about our latest productions and marketing insights.
            </p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-[10px] uppercase tracking-widest outline-none focus:border-gold transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gold hover:text-white transition-colors">
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* End Credits Style Bottom */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-8">
            <span className="cinematic-text !text-[7px]">Directed by Shubham Bhagat</span>
            <span className="cinematic-text !text-[7px]">Produced in Nashik</span>
            <span className="cinematic-text !text-[7px]">Shot on 8K</span>
          </div>
          
          <p className="text-white/20 text-[8px] uppercase tracking-[0.4em]">
            © {new Date().getFullYear()} THE FILMING COMPANY • ALL RIGHTS RESERVED • CINEMATIC EXPERIENCE
          </p>
        </div>
      </div>
    </footer>
  );
}

