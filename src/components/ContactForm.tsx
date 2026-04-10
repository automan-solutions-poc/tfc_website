import { GlassCard } from './UI';

export default function ContactForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for form submission
  };

  return (
    <GlassCard className="!p-6 md:!p-10">
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-gold">Name</label>
            <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-gold outline-none transition-all" placeholder="John Doe" required />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-gold">Email</label>
            <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-gold outline-none transition-all" placeholder="john@example.com" required />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-gold">Service Interested In</label>
          <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-gold outline-none transition-all appearance-none">
            <option className="bg-charcoal">Video Production</option>
            <option className="bg-charcoal">Branding & Marketing</option>
            <option className="bg-charcoal">Photography</option>
            <option className="bg-charcoal">Event Management</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-gold">Message</label>
          <textarea rows={6} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-gold outline-none transition-all min-h-[120px] md:min-h-[180px]" placeholder="Tell us about your project..." required />
        </div>
        <button type="submit" className="w-full bg-gold text-charcoal py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-white transition-all text-xs md:text-sm">
          Send Message
        </button>
      </form>
    </GlassCard>
  );
}

