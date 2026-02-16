import { PageHeader } from '../components/PageHeader';
import { Services as ServicesSection } from '../components/sections/Services';
import { SEO } from '../components/SEO';

export function Services() {
  return (
    <>
      <SEO 
        title="Architectural Services - Residential, Commercial & Urban Design | Vision Studio"
        description="Explore Vision Studio's comprehensive services: residential design, commercial architecture, interior design, urban planning, and sustainable building solutions."
        keywords="architectural services, residential design, commercial architecture, interior design, urban planning, sustainable building, renovation services, architectural consulting"
      />
      <PageHeader
        subtitle="What We Offer"
        title="Our Services"
        description="Comprehensive architectural solutions tailored to bring your vision to life with precision, creativity, and excellence."
        backgroundImage="https://images.unsplash.com/photo-1600607687644-c7171b42498f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
      />
      <ServicesSection />
    </>
  );
}