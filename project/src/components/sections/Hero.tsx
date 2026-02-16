import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { OptimizedImage } from '../OptimizedImage';

const AnimatedCounter = ({ target, suffix = '', delay = 0 }: { target: number; suffix?: string; delay?: number }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasStarted(true);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!hasStarted) return;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const newCount = Math.min(Math.floor(increment * currentStep), target);
      setCount(newCount);

      if (currentStep >= steps) {
        clearInterval(timer);
        setCount(target);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [target, hasStarted]);

  return <span className="inline-block min-w-[60px] sm:min-w-[80px] text-center">{count}{suffix}</span>;
};

export function Hero() {
  return (
    <section className="relative h-[70vh] sm:h-[80vh] md:h-[90vh] lg:h-screen flex items-center justify-center overflow-hidden">
      {/* Background with strong overlay */}
      <div className="absolute inset-0">
        <OptimizedImage
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Modern architectural design"
          className="absolute inset-0"
          priority={true}
          width={2000}
          height={1200}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 sm:mb-8 md:mb-12"
        >
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold mb-4 sm:mb-6 md:mb-8 tracking-tight leading-none"
            style={{ textShadow: '0 8px 40px rgba(0,0,0,0.9), 0 4px 20px rgba(0,0,0,0.8)' }}
          >
            Crafting Timeless Spaces
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl mb-6 sm:mb-8 md:mb-10 text-white max-w-3xl mx-auto leading-relaxed font-light px-4"
            style={{ textShadow: '0 6px 30px rgba(0,0,0,0.9), 0 3px 15px rgba(0,0,0,0.8)' }}
          >
            Where innovative design meets sustainable architecture. We transform visions into 
            extraordinary spaces that inspire and endure.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 md:mb-16 px-4"
        >
          <Link to="/portfolio" className="w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto group bg-white text-stone-900 hover:bg-stone-100 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm sm:text-base font-semibold tracking-wide transition-all duration-300 shadow-2xl hover:shadow-3xl flex items-center justify-center"
            >
              Explore Portfolio
              <ArrowRight className="inline-block ml-2 sm:ml-3 group-hover:translate-x-1 transition-transform duration-300" size={18} />
            </motion.button>
          </Link>
          
          <Link to="/contact" className="w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto group border-2 border-white text-white hover:bg-white hover:text-stone-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm sm:text-base font-semibold tracking-wide transition-all duration-300 flex items-center justify-center"
            >
              <Play size={16} className="mr-2 sm:mr-3" />
              Get Started
            </motion.button>
          </Link>
        </motion.div>

        {/* Stats - Compact and visible */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 lg:gap-6 max-w-4xl mx-auto px-4"
        >
          {[
            { number: 200, suffix: '+', label: 'Projects', delay: 1.2 },
            { number: 15, suffix: '+', label: 'Years', delay: 1.4 },
            { number: 50, suffix: '+', label: 'Awards', delay: 1.6 }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
              className="text-center bg-black/50 backdrop-blur-lg rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 border-2 border-white/30 shadow-2xl"
            >
              <div 
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-1 sm:mb-2 text-white"
                style={{ textShadow: '0 6px 30px rgba(0,0,0,1), 0 3px 15px rgba(0,0,0,0.9)' }}
              >
                <AnimatedCounter 
                  target={stat.number} 
                  suffix={stat.suffix} 
                  delay={stat.delay}
                />
              </div>
              <div 
                className="text-xs sm:text-sm md:text-base text-white uppercase tracking-wider font-bold"
                style={{ textShadow: '0 4px 20px rgba(0,0,0,1), 0 2px 10px rgba(0,0,0,0.9)' }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
