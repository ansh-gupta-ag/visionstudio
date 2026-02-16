import { PageHeader } from '../components/PageHeader';
import { Contact as ContactSection } from '../components/sections/Contact';
import { SEO } from '../components/SEO';

export function Contact() {
  return (
    <>
      <SEO 
        title="Contact Vision Studio - Get Your Free Consultation Today"
        description="Contact Vision Studio for your architectural design needs. Get a free consultation for residential, commercial, or urban planning projects. Call +1-555-123-4567 or email noniseb161@codgal.com"
        keywords="contact architect, architecture consultation, architectural services inquiry, get quote, architecture firm contact, design consultation"
      />
      <PageHeader
        subtitle="Get In Touch"
        title="Contact Us"
        description="Ready to start your project? Let's discuss how we can transform your vision into reality."
        backgroundImage="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
      />
      <ContactSection />
    </>
  );
}