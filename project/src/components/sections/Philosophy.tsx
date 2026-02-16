import { Section } from '../Section';
import { Leaf, Lightbulb, Compass, Hammer } from 'lucide-react';
import { motion } from 'framer-motion';

export function Philosophy() {
  const principles = [
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We prioritize environmental responsibility through eco-friendly materials and energy-efficient designs.',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Embracing cutting-edge technologies and forward-thinking design methodologies.',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: Compass,
      title: 'Context & Culture',
      description: 'Every design responds to its unique cultural, historical, and geographical context.',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      icon: Hammer,
      title: 'Craftsmanship',
      description: 'Meticulous attention to detail ensures the highest quality in every aspect.',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <Section id="philosophy" background="beige" padding="xl" className="relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-stone-500 mb-4 font-medium">
            Our Philosophy
          </p>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 mb-6">
            Design Principles
          </h2>
          
          <p className="text-lg md:text-xl text-stone-600 max-w-3xl mx-auto">
            Our approach to architecture is rooted in four fundamental principles that guide
            every project from concept to completion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-stone-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${principle.color} rounded-xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                <principle.icon className="text-white" size={28} />
              </div>

              <h3 className="font-serif text-xl font-bold text-stone-900 mb-4">
                {principle.title}
              </h3>
              
              <p className="text-stone-600 leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
