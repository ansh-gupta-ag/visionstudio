import { Section } from '../Section';
import { Award, Users, Building2, Target, Sparkles, TrendingUp, Globe, Zap } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const stats = [
  { 
    icon: Building2, 
    value: 250, 
    suffix: '+',
    label: 'Projects Completed',
    description: 'Residential & Commercial',
    color: 'from-blue-500 to-cyan-500'
  },
  { 
    icon: Users, 
    value: 150, 
    suffix: '+',
    label: 'Happy Clients',
    description: 'Worldwide Recognition',
    color: 'from-purple-500 to-pink-500'
  },
  { 
    icon: Award, 
    value: 35, 
    suffix: '+',
    label: 'Awards Won',
    description: 'International Honors',
    color: 'from-amber-500 to-orange-500'
  },
  { 
    icon: Target, 
    value: 20, 
    suffix: '+',
    label: 'Years Experience',
    description: 'Industry Leadership',
    color: 'from-green-500 to-emerald-500'
  }
];

const features = [
  { icon: Sparkles, text: 'Innovative Design Solutions' },
  { icon: TrendingUp, text: 'Sustainable Practices' },
  { icon: Globe, text: 'Global Recognition' },
  { icon: Zap, text: 'Fast Project Delivery' }
];

const AnimatedCounter = ({ target, suffix = '' }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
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
  }, [target]);

  return <span>{count}{suffix}</span>;
};

export function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <Section id="about" background="white" padding="xl" className="relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl opacity-30"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
          className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-amber-100 to-pink-100 rounded-full blur-3xl opacity-30"
        />
      </div>

      {/* Geometric pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      <div ref={ref} className="relative">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
            className="inline-block mb-6"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-50" />
              <div className="relative bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-semibold tracking-wider">
                ABOUT DPS
              </div>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-stone-900 via-stone-700 to-stone-900 bg-clip-text text-transparent">
              Crafting Architectural
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Excellence
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed"
          >
            Transforming visions into reality through innovative design and sustainable architecture
          </motion.p>
        </motion.div>

        {/* Stats Grid - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ 
                y: -15,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              <div className="relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-stone-100 overflow-hidden">
                {/* Gradient background on hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Animated corner accents */}
                <div className="absolute top-0 left-0 w-16 h-16">
                  <motion.div
                    className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-stone-300 group-hover:border-stone-500 transition-colors duration-300"
                    whileHover={{ scale: 1.2 }}
                  />
                </div>
                <div className="absolute bottom-0 right-0 w-16 h-16">
                  <motion.div
                    className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-stone-300 group-hover:border-stone-500 transition-colors duration-300"
                    whileHover={{ scale: 1.2 }}
                  />
                </div>

                {/* Icon with gradient */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                >
                  <stat.icon size={28} className="text-white" />
                </motion.div>

                {/* Animated number */}
                <motion.div
                  className="font-serif text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-stone-900 to-stone-600 bg-clip-text text-transparent"
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </motion.div>

                <h3 className="text-base font-bold text-stone-900 mb-2 tracking-wide">
                  {stat.label}
                </h3>

                <p className="text-sm text-stone-600 leading-relaxed">
                  {stat.description}
                </p>

                {/* Animated bottom line */}
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color}`}
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Content Section with Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-stone-700 leading-relaxed"
              >
                Founded in 2004, <span className="font-semibold text-stone-900">DPS</span> has been at the forefront of architectural innovation, creating spaces that seamlessly blend functionality with aesthetic excellence.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-stone-700 leading-relaxed"
              >
                Our multidisciplinary team of architects, designers, and engineers work collaboratively to deliver exceptional projects that exceed expectations and stand the test of time.
              </motion.p>
            </div>

            {/* Features List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-3 group"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon size={20} className="text-white" />
                  </div>
                  <span className="text-stone-700 font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image/Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Architecture"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              
              {/* Floating badge */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
                className="absolute bottom-8 left-8 bg-white rounded-2xl p-6 shadow-2xl"
              >
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  20+
                </div>
                <div className="text-sm font-semibold text-stone-700">
                  Years of Excellence
                </div>
              </motion.div>
            </div>

            {/* Decorative elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -right-10 w-32 h-32 border-4 border-blue-200 rounded-full opacity-50"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-10 -left-10 w-24 h-24 border-4 border-purple-200 rounded-full opacity-50"
            />
          </motion.div>
        </div>

        {/* Quote Section - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-stone-50 to-stone-100 rounded-3xl p-12 shadow-xl border border-stone-200">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: "spring" }}
              className="text-6xl text-blue-500 mb-6"
            >
              "
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-2xl md:text-3xl font-serif text-stone-800 italic leading-relaxed mb-6"
            >
              Architecture is not just about buildings; it's about creating experiences, 
              emotions, and memories that last a lifetime.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center justify-center space-x-4"
            >
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-stone-400" />
              <span className="text-sm font-semibold text-stone-600 tracking-wider uppercase">
                Our Philosophy
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-stone-400" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
