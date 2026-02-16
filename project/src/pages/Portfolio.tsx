import { PageHeader } from '../components/PageHeader';
import { Portfolio as PortfolioSection } from '../components/sections/Portfolio';
import { SEO } from '../components/SEO';

export function Portfolio() {
  return (
    <>
      <SEO 
        title="Architecture Portfolio - Award-Winning Projects | Vision Studio"
        description="Explore Vision Studio's portfolio of award-winning residential, commercial, and urban design projects. View our innovative architectural solutions and completed works."
        keywords="architecture portfolio, completed projects, residential projects, commercial buildings, architectural showcase, design gallery, building projects"
      />
      <PageHeader
        subtitle="Our Work"
        title="Portfolio"
        description="Explore our collection of award-winning projects that showcase our commitment to design excellence and innovation."
        backgroundImage="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
      />
      <PortfolioSection />
    </>
  );
}