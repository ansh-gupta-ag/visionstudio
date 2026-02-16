import { motion } from 'framer-motion';
import { SEO } from '../components/SEO';

export function CookiePolicy() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <SEO 
        title="Cookie Policy - Vision Studio"
        description="Learn about how Vision Studio uses cookies on our website to improve your browsing experience and analyze site usage."
        keywords="cookie policy, website cookies, tracking, Vision Studio cookies"
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-8">Cookie Policy</h1>
          <p className="text-stone-600 mb-8">Last updated: February 9, 2026</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">1. What Are Cookies?</h2>
              <p className="text-stone-700 mb-4">
                Cookies are small text files that are placed on your computer or mobile device when you visit our website. 
                They are widely used to make websites work more efficiently and provide information to website owners.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">2. How We Use Cookies</h2>
              <p className="text-stone-700 mb-4">
                Vision Studio uses cookies to:
              </p>
              <ul className="list-disc pl-6 text-stone-700 mb-4">
                <li>Remember your preferences and settings</li>
                <li>Analyze how you use our website</li>
                <li>Improve website performance and user experience</li>
                <li>Provide personalized content</li>
                <li>Enable social media features</li>
                <li>Measure the effectiveness of our marketing campaigns</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">3. Types of Cookies We Use</h2>
              
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-stone-900 mb-3">Essential Cookies</h3>
                <p className="text-stone-700 mb-4">
                  These cookies are necessary for the website to function properly. They enable basic functions like 
                  page navigation and access to secure areas of the website.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-stone-900 mb-3">Analytics Cookies</h3>
                <p className="text-stone-700 mb-4">
                  We use Google Analytics to collect information about how visitors use our site. These cookies help 
                  us understand which pages are most popular and how visitors move around the site.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-stone-900 mb-3">Functional Cookies</h3>
                <p className="text-stone-700 mb-4">
                  These cookies allow the website to remember choices you make and provide enhanced, more personal features.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-stone-900 mb-3">Marketing Cookies</h3>
                <p className="text-stone-700 mb-4">
                  These cookies track your online activity to help advertisers deliver more relevant advertising or 
                  to limit how many times you see an ad.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">4. Third-Party Cookies</h2>
              <p className="text-stone-700 mb-4">
                We may use third-party services that place cookies on your device, including:
              </p>
              <ul className="list-disc pl-6 text-stone-700 mb-4">
                <li><strong>Google Analytics:</strong> For website analytics and performance monitoring</li>
                <li><strong>Social Media Platforms:</strong> For social sharing buttons and embedded content</li>
                <li><strong>Marketing Platforms:</strong> For advertising and remarketing purposes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">5. Managing Cookies</h2>
              <p className="text-stone-700 mb-4">
                You can control and manage cookies in several ways:
              </p>
              
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-stone-900 mb-3">Browser Settings</h3>
                <p className="text-stone-700 mb-4">
                  Most browsers allow you to control cookies through their settings preferences. You can set your 
                  browser to refuse cookies or delete certain cookies.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-stone-900 mb-3">Opt-Out Tools</h3>
                <p className="text-stone-700 mb-4">
                  You can opt out of Google Analytics by installing the Google Analytics Opt-out Browser Add-on.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">6. Cookie Consent</h2>
              <p className="text-stone-700 mb-4">
                By continuing to use our website, you consent to our use of cookies as described in this policy. 
                You can withdraw your consent at any time by adjusting your browser settings.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">7. Updates to This Policy</h2>
              <p className="text-stone-700 mb-4">
                We may update this Cookie Policy from time to time to reflect changes in our practices or for 
                other operational, legal, or regulatory reasons.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">8. Contact Us</h2>
              <p className="text-stone-700 mb-4">
                If you have any questions about our use of cookies, please contact us:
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