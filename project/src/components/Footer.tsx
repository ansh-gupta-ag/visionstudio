import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, MessageCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Logo } from './Logo';

export function Footer() {
  const quickLinks = [
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  const services = [
    'Residential Design',
    'Commercial Architecture',
    'Interior Design',
    'Urban Planning'
  ];

  return (
    <footer className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-block mb-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center space-x-3"
                >
                  <Logo size={40} className="text-white" />
                  <span className="text-2xl md:text-3xl font-serif font-bold tracking-wider">
                    Vision Studio
                  </span>
                </motion.div>
              </Link>
              <p className="text-stone-300 mb-6 leading-relaxed text-sm md:text-base">
                Crafting exceptional architectural experiences through innovative design,
                sustainable practices, and meticulous attention to detail.
              </p>

              {/* Social Links */}
              <div className="flex space-x-3">
                {[
                  { icon: Facebook, href: '#', label: 'Facebook' },
                  { icon: Instagram, href: '#', label: 'Instagram' },
                  { icon: Linkedin, href: '#', label: 'LinkedIn' },
                  { icon: MessageCircle, href: '#', label: 'WhatsApp' }
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-white/10 hover:bg-white hover:text-stone-900 rounded-lg flex items-center justify-center transition-all duration-300 border border-white/20 hover:border-white"
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="font-semibold mb-4 text-base md:text-lg flex items-center">
                Quick Links
                <span className="ml-2 w-8 h-0.5 bg-gradient-to-r from-white to-transparent"></span>
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-stone-300 hover:text-white transition-colors duration-200 flex items-center group text-sm md:text-base"
                    >
                      <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 -ml-5 group-hover:ml-0 transition-all duration-300" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="font-semibold mb-4 text-base md:text-lg flex items-center">
                Services
                <span className="ml-2 w-8 h-0.5 bg-gradient-to-r from-white to-transparent"></span>
              </h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service} className="text-stone-300 text-sm md:text-base flex items-start">
                    <span className="mr-2 text-white">•</span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h4 className="font-semibold mb-4 text-base md:text-lg flex items-center">
                Contact
                <span className="ml-2 w-8 h-0.5 bg-gradient-to-r from-white to-transparent"></span>
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start group">
                  <a 
                    href="https://maps.google.com/?q=123+Design+Street,+Creative+District,+New+York,+NY+10001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start w-full hover:opacity-80 transition-opacity"
                  >
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 group-hover:bg-white/20 transition-colors">
                      <MapPin size={18} />
                    </div>
                    <div className="text-stone-300 text-sm md:text-base">
                      <div className="font-medium text-white mb-1">Visit Us</div>
                      123 Design Street<br />
                      Creative District<br />
                      New York, NY 10001
                    </div>
                  </a>
                </li>
                <li className="flex items-start group">
                  <a 
                    href="tel:+15551234567"
                    className="flex items-start w-full hover:opacity-80 transition-opacity"
                  >
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 group-hover:bg-white/20 transition-colors">
                      <Phone size={18} />
                    </div>
                    <div className="text-stone-300 text-sm md:text-base">
                      <div className="font-medium text-white mb-1">Call Us</div>
                      +1 (555) 123-4567
                    </div>
                  </a>
                </li>
                <li className="flex items-start group">
                  <a 
                    href="mailto:noniseb161@codgal.com"
                    className="flex items-start w-full hover:opacity-80 transition-opacity"
                  >
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 group-hover:bg-white/20 transition-colors">
                      <Mail size={18} />
                    </div>
                    <div className="text-stone-300 text-sm md:text-base">
                      <div className="font-medium text-white mb-1">Email Us</div>
                      noniseb161@codgal.com
                    </div>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 md:py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-stone-400 text-xs md:text-sm text-center md:text-left">
              <p>&copy; {new Date().getFullYear()} Vision Studio. All rights reserved.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-xs md:text-sm">
              <Link to="/privacy-policy" className="text-stone-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="text-stone-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookie-policy" className="text-stone-400 hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom line */}
      <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
    </footer>
  );
}
