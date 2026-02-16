import { motion } from 'framer-motion';
import { SEO } from '../components/SEO';

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <SEO 
        title="Privacy Policy - Vision Studio"
        description="Learn how Vision Studio collects, uses, and protects your personal information. Read our comprehensive privacy policy."
        keywords="privacy policy, data protection, personal information, Vision Studio privacy"
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-8">Privacy Policy</h1>
          <p className="text-stone-600 mb-8">Last updated: February 9, 2026</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">1. Information We Collect</h2>
              <p className="text-stone-700 mb-4">
                At Vision Studio, we collect information you provide directly to us, such as when you:
              </p>
              <ul className="list-disc pl-6 text-stone-700 mb-4">
                <li>Fill out our contact forms</li>
                <li>Request a consultation</li>
                <li>Subscribe to our newsletter</li>
                <li>Communicate with us via email or phone</li>
                <li>Visit our website (through cookies and analytics)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">2. How We Use Your Information</h2>
              <p className="text-stone-700 mb-4">We use the information we collect to:</p>
              <ul className="list-disc pl-6 text-stone-700 mb-4">
                <li>Respond to your inquiries and provide architectural services</li>
                <li>Send you project updates and communications</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
                <li>Send marketing communications (with your consent)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">3. Information Sharing</h2>
              <p className="text-stone-700 mb-4">
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except:
              </p>
              <ul className="list-disc pl-6 text-stone-700 mb-4">
                <li>To trusted service providers who assist in operating our website</li>
                <li>When required by law or to protect our rights</li>
                <li>With your explicit consent</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">4. Data Security</h2>
              <p className="text-stone-700 mb-4">
                We implement appropriate security measures to protect your personal information against unauthorized access, 
                alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">5. Cookies</h2>
              <p className="text-stone-700 mb-4">
                Our website uses cookies to enhance your browsing experience. You can choose to disable cookies through 
                your browser settings, though this may affect website functionality.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">6. Your Rights</h2>
              <p className="text-stone-700 mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 text-stone-700 mb-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Opt-out of marketing communications</li>
                <li>Data portability</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">7. Contact Us</h2>
              <p className="text-stone-700 mb-4">
                If you have questions about this Privacy Policy, please contact us:
              </p>
              <div className="bg-stone-50 p-6 rounded-lg">
                <p className="text-stone-700 mb-2"><strong>Vision Studio</strong></p>
                <p className="text-stone-700 mb-2">123 Design Street, Creative District</p>
                <p className="text-stone-700 mb-2">New York, NY 10001</p>
                <p className="text-stone-700 mb-2">Email: noniseb161@codgal.com</p>
                <p className="text-stone-700">Phone: +1 (555) 123-4567</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">8. Changes to This Policy</h2>
              <p className="text-stone-700 mb-4">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
                the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}