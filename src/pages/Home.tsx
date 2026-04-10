import Hero from '../components/Hero';
import ClientLogos from '../components/ClientLogos';
import ServiceCard from '../components/ServiceCard';
import AboutSection from '../components/AboutSection';
import { SectionTitle } from '../components/UI';
import { SERVICES } from '../constants/data';

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <ClientLogos />
      
      <section id="services" className="py-16 md:py-24 px-4 md:px-12 bg-black/30">
        <SectionTitle subtitle="What We Do">Core Services</SectionTitle>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </section>

      <AboutSection />
    </div>
  );
}

