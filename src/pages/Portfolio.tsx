/* Gallery Page (Commented Out)
import { ArrowUpRight } from 'lucide-react';
import { SectionTitle, GlassCard } from '../components/UI';
import PortfolioGrid from '../components/PortfolioGrid';
import { CLIENTS } from '../constants/data';

export default function Portfolio() {
  const healthcareClients = CLIENTS.filter(c => c.category === 'Healthcare');
  const educationClients = CLIENTS.filter(c => c.category === 'Education');
  const govtClients = CLIENTS.filter(c => c.category === 'Govt & Defence');

  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24 px-4 md:px-12">
      <SectionTitle subtitle="Our Work">Client Portfolio</SectionTitle>
      <PortfolioGrid />

      <div className="mt-16 md:mt-24">
        <SectionTitle subtitle="Trusted By">Full Client List</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            { title: 'Healthcare', list: healthcareClients },
            { title: 'Education', list: educationClients },
            { title: 'Govt & Defence', list: govtClients }
          ].map((cat) => (
            <GlassCard key={cat.title} className="flex flex-col h-full !p-6 md:!p-8">
              <h3 className="text-gold font-bold uppercase tracking-widest text-xs md:text-sm mb-4 md:mb-6">{cat.title}</h3>
              <div className="space-y-3 md:space-y-4 flex-grow">
                {cat.list.map(client => (
                  <div key={client.name} className="flex items-center justify-between group cursor-default">
                    <span className="text-base md:text-lg font-serif group-hover:text-gold transition-colors">{client.name}</span>
                    <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity text-gold w-3.5 h-3.5 md:w-4 md:h-4" />
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
*/

