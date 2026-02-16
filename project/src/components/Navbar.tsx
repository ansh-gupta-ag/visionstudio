import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { Logo } from './Logo';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' }
  ];

  const isHomePage = location.pathname === '/';

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isOpen && !target.closest('nav')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <nav
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || !isHomePage
          ? 'bg-white/95 backdrop-blur-sm shadow-lg' 
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className={clsx(
              "flex items-center space-x-3 transition-colors duration-300 hover:opacity-80",
              scrolled || !isHomePage ? "text-stone-900" : "text-white"
            )}
            onClick={() => setIsOpen(false)}
          >
            <Logo 
              size={40} 
              className={clsx(
                "transition-colors duration-300",
                scrolled || !isHomePage ? "text-stone-900" : "text-white"
              )}
            />
            <span className="text-xl md:text-2xl font-serif font-bold tracking-wider">
              Vision Studio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={link.href}
                  className={clsx(
                    'relative text-sm font-medium transition-all duration-300 px-4 py-2 rounded-lg border-2 cursor-pointer',
                    location.pathname === link.href
                      ? scrolled || !isHomePage 
                        ? 'text-white bg-stone-900 font-semibold shadow-md border-stone-900' 
                        : 'text-stone-900 bg-white font-semibold shadow-lg border-white'
                      : scrolled || !isHomePage
                        ? 'text-stone-600 hover:text-stone-900 hover:bg-stone-100 border-transparent hover:border-stone-900'
                        : 'text-white/90 hover:text-white hover:bg-white/10 border-transparent hover:border-white'
                  )}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className={clsx(
              "md:hidden p-2 rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2",
              scrolled || !isHomePage 
                ? "text-stone-900 hover:bg-stone-100 focus:ring-stone-500" 
                : "text-white hover:bg-white/10 focus:ring-white"
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white shadow-lg border-t border-stone-200"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link
                    to={link.href}
                    className={clsx(
                      'block py-3 px-4 text-base font-medium rounded-lg transition-all duration-200 relative overflow-hidden border-2 cursor-pointer',
                      location.pathname === link.href
                        ? 'text-white bg-gradient-to-r from-stone-900 to-stone-800 shadow-md font-semibold border-stone-900'
                        : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100 hover:shadow-sm border-transparent hover:border-stone-300'
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="relative z-10 flex items-center justify-between">
                      {link.name}
                      {location.pathname === link.href && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-2 h-2 bg-white rounded-full"
                        />
                      )}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
