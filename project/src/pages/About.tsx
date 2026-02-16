import { PageHeader } from '../components/PageHeader';
import { About as AboutSection } from '../components/sections/About';
import { Philosophy } from '../components/sections/Philosophy';
import { OwnerMessage } from '../components/sections/OwnerMessage';
import { Testimonials } from '../components/sections/Testimonials';
import { SEO } from '../components/SEO';

export function About() {
  return (
    <>
      <SEO 
        title="About Vision Studio - Our Story, Vision & Design Philosophy"
        description="Learn about Vision Studio's journey, design philosophy, and commitment to sustainable innovation. Meet our team of expert architects dedicated to transforming spaces."
        keywords="about Vision Studio, architecture firm history, design philosophy, sustainable design, architectural team, company values"
      />
      <PageHeader
        subtitle="Who We Are"
        title="About Vision Studio"
        description="A team of passionate architects dedicated to creating timeless spaces that inspire and transform lives through innovative design."
        backgroundImage="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
      />
      <AboutSection />
      <Philosophy />
      <OwnerMessage />
      <Testimonials />
    </>
  );
}