import { Hero } from '../components/sections/Hero';
import { Intro } from '../components/sections/Intro';
import { Philosophy } from '../components/sections/Philosophy';
import { SEO } from '../components/SEO';

export function Home() {
  return (
    <div>
      <SEO 
        title="Vision Studio - Award-Winning Architectural Design & Sustainable Solutions"
        description="Transform your vision with Vision Studio. Expert architectural design, sustainable building solutions, urban planning, and interior design services. Contact us for innovative design excellence."
        keywords="architecture firm, architectural design, sustainable architecture, green building, modern architecture, residential design, commercial architecture, urban planning, interior design, Vision Studio"
      />
      <Hero />
      <Intro />
      <Philosophy />
    </div>
  );
}