import { motion } from 'framer-motion';
import { SEO } from '../components/SEO';

export function TermsOfService() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <SEO 
        title="Terms of Service - Vision Studio"
        description="Read Vision Studio's terms of service, including our service agreements, intellectual property rights, and user responsibilities."
        keywords="terms of service, service agreement, legal terms, Vision Studio terms"
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-8">Terms of Service</h1>
          <p className="text-stone-600 mb-8">Last updated: February 9, 2026</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">1. Acceptance of Terms</h2>
              <p className="text-stone-700 mb-4">
                By accessing and using the Vision Studio website and services, you accept and agree to be bound by 
                the terms and provision of this agreement. If you do not agree to abide by the above, please do not 
                use this service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">2. Services</h2>
              <p className="text-stone-700 mb-4">
                Vision Studio provides architectural design services, including but not limited to:
              </p>
              <ul className="list-disc pl-6 text-stone-700 mb-4">
                <li>Residential architectural design</li>
                <li>Commercial architectural design</li>
                <li>Interior design services</li>
                <li>Urban planning consultation</li>
                <li>Sustainable design solutions</li>
                <li>Project management services</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">3. Client Responsibilities</h2>
              <p className="text-stone-700 mb-4">Clients agree to:</p>
              <ul className="list-disc pl-6 text-stone-700 mb-4">
                <li>Provide accurate and complete project information</li>
                <li>Make timely payments as agreed in the service contract</li>
                <li>Respond promptly to requests for feedback and approvals</li>
                <li>Obtain necessary permits and approvals as required</li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">4. Intellectual Property</h2>
              <p className="text-stone-700 mb-4">
                All designs, drawings, specifications, and other materials created by Vision Studio remain our 
                intellectual property until full payment is received. Upon full payment, clients receive a license 
                to use the materials for the specific project only.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">5. Payment Terms</h2>
              <p className="text-stone-700 mb-4">
                Payment terms will be specified in individual service agreements. Generally:
              </p>
              <ul className="list-disc pl-6 text-stone-700 mb-4">
                <li>Initial consultation fees are due upon scheduling</li>
                <li>Project fees are typically paid in installments based on project milestones</li>
                <li>Late payments may incur additional charges</li>
                <li>All fees are non-refundable unless otherwise specified</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">6. Limitation of Liability</h2>
              <p className="text-stone-700 mb-4">
                Vision Studio's liability is limited to the amount paid for services. We are not liable for 
                indirect, incidental, or consequential damages. Our services are provided "as is" without warranties 
                of any kind.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">7. Project Changes</h2>
              <p className="text-stone-700 mb-4">
                Changes to project scope, timeline, or specifications may result in additional fees. All changes 
                must be agreed upon in writing before implementation.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">8. Termination</h2>
              <p className="text-stone-700 mb-4">
                Either party may terminate services with written notice. Upon termination, clients are responsible 
                for payment of all work completed to date.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">9. Governing Law</h2>
              <p className="text-stone-700 mb-4">
                These terms are governed by the laws of New York State. Any disputes will be resolved through 
                binding arbitration in New York, NY.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">10. Contact Information</h2>
              <p className="text-stone-700 mb-4">
                For questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-stone-50 p-6 rounded-lg">
                <p className="text-stone-700 mb-2"><strong>Vision Studio</strong></p>
                <p className="text-stone-700 mb-2">123 Design Street, Creative District</p>
                <p className="text-stone-700 mb-2">New York, NY 10001</p>
                <p className="text-stone-700 mb-2">Email: noniseb161@codgal.com</p>
                <p className="text-stone-700">Phone: +1 (555) 123-4567</p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}