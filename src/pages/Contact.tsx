import { MapPin, Phone, Mail } from 'lucide-react';
import { SectionTitle } from '../components/UI';
import { CONTACT_INFO } from '../constants/data';

export default function Contact() {
  return (
    <div className="pt-32 md:pt-44 pb-16 md:pb-24 px-4 md:px-12 relative overflow-hidden min-h-screen flex flex-col items-center">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[100px] -z-10" />
      
      <div className="w-full max-w-2xl">
        <SectionTitle subtitle="Get In Touch">Let's Create Together</SectionTitle>
        <p className="text-white/80 mb-8 md:mb-12 text-sm md:text-base">
          Ready to elevate your brand? Reach out to us for a consultation and let's start filming your success story.
        </p>
        
        <div className="space-y-6 md:space-y-8">
          <div className="flex items-start gap-4 md:gap-6">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gold flex items-center justify-center shrink-0">
              <MapPin className="text-charcoal w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <h4 className="text-base md:text-lg font-bold uppercase tracking-wider mb-1">Our Studio</h4>
              <p className="text-white/80 text-sm md:text-base">{CONTACT_INFO.address}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 md:gap-6">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gold flex items-center justify-center shrink-0">
              <Phone className="text-charcoal w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <h4 className="text-base md:text-lg font-bold uppercase tracking-wider mb-1">Call Us</h4>
              <p className="text-white/80 text-sm md:text-base">
                {CONTACT_INFO.phones.join(' / ')}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 md:gap-6">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gold flex items-center justify-center shrink-0">
              <Mail className="text-charcoal w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <h4 className="text-base md:text-lg font-bold uppercase tracking-wider mb-1">Email</h4>
              <p className="text-white/80 text-sm md:text-base">{CONTACT_INFO.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

