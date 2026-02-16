import { useState, useMemo } from 'react';
import { Section } from '../Section';
import { MapPin, Calendar, ArrowUpRight, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { OptimizedImage } from '../OptimizedImage';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  location: string;
  year: number;
  area: string;
  image_url: string;
}

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects: Project[] = [
    {
      id: 1,
      title: 'Modern Villa Residence',
      category: 'Residential',
      description: 'A contemporary family home featuring sustainable design principles and innovative spatial arrangements.',
      location: 'Beverly Hills, CA',
      year: 2023,
      area: '4,500 sq ft',
      image_url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 2,
      title: 'Corporate Headquarters',
      category: 'Commercial',
      description: 'A state-of-the-art office building designed for collaboration and productivity in the modern workplace.',
      location: 'Downtown LA, CA',
      year: 2023,
      area: '25,000 sq ft',
      image_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 3,
      title: 'University Library',
      category: 'Institutional',
      description: 'An innovative learning space that combines traditional library functions with modern technology.',
      location: 'Stanford, CA',
      year: 2022,
      area: '15,000 sq ft',
      image_url: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 4,
      title: 'Luxury Penthouse',
      category: 'Residential',
      description: 'An exclusive penthouse apartment with panoramic city views and premium finishes throughout.',
      location: 'Manhattan, NY',
      year: 2023,
      area: '3,200 sq ft',
      image_url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 5,
      title: 'Retail Complex',
      category: 'Commercial',
      description: 'A mixed-use development combining retail, dining, and entertainment in an urban setting.',
      location: 'Miami, FL',
      year: 2022,
      area: '50,000 sq ft',
      image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 6,
      title: 'Future City Concept',
      category: 'Conceptual',
      description: 'A visionary design exploring sustainable urban living and green architecture for future cities.',
      location: 'Concept Design',
      year: 2024,
      area: 'Master Plan',
      image_url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 7,
      title: 'Community Center',
      category: 'Institutional',
      description: 'A vibrant community hub designed to bring people together through shared spaces and activities.',
      location: 'Portland, OR',
      year: 2023,
      area: '8,500 sq ft',
      image_url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 8,
      title: 'Eco-Friendly Office',
      category: 'Commercial',
      description: 'A LEED Platinum certified office building showcasing the latest in sustainable design technology.',
      location: 'Seattle, WA',
      year: 2022,
      area: '18,000 sq ft',
      image_url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 9,
      title: 'Smart Home Design',
      category: 'Conceptual',
      description: 'An innovative residential concept integrating IoT technology with sustainable living principles.',
      location: 'Concept Design',
      year: 2024,
      area: '2,800 sq ft',
      image_url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop&auto=format'
    }
  ];

  const categories = ['All', 'Residential', 'Commercial', 'Institutional', 'Conceptual'];

  // Use useMemo to optimize filtering performance
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projects;
    }
    return projects.filter(project => project.category === activeFilter);
  }, [activeFilter]);

  const handleFilter = (category: string) => {
    setActiveFilter(category);
  };

  return (
    <Section id="portfolio" background="beige" padding="xl" className="relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto mb-12"
        >
          {/* Filter buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleFilter(category)}
                className={`relative px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 rounded-full overflow-hidden border-2 ${
                  activeFilter === category
                    ? 'text-white border-stone-900 shadow-lg'
                    : 'text-stone-700 border-stone-300 hover:border-stone-900 hover:text-stone-900 hover:shadow-md bg-white'
                }`}
              >
                {activeFilter === category && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 rounded-full"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <Link key={project.id} to={`/portfolio/${project.id}`}>
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ 
                    duration: 0.3, 
                    delay: index * 0.05,
                    layout: { duration: 0.2 }
                  }}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-t-2xl relative">
                    <OptimizedImage
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full"
                      width={800}
                      height={600}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    {/* Overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-stone-900/20 to-transparent flex items-center justify-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                        className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-white shadow-lg"
                      >
                        <Eye size={24} className="text-stone-900" />
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs uppercase tracking-widest text-stone-500 font-medium">
                        {project.category}
                      </span>
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 45 }}
                        transition={{ duration: 0.2 }}
                        className="w-8 h-8 bg-stone-100 rounded-full flex items-center justify-center group-hover:bg-stone-900 group-hover:text-white transition-colors duration-300"
                      >
                        <ArrowUpRight size={16} />
                      </motion.div>
                    </div>
                    
                    <h3 className="font-serif text-xl font-bold text-stone-900 mb-2 group-hover:text-stone-700 transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    <p className="text-sm text-stone-600 mb-4 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-stone-500">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <MapPin size={12} className="mr-1" />
                          {project.location}
                        </div>
                        <div className="flex items-center">
                          <Calendar size={12} className="mr-1" />
                          {project.year}
                        </div>
                      </div>
                      <span className="font-medium">{project.area}</span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="h-px bg-gradient-to-r from-transparent via-stone-400 to-transparent mx-auto mb-8"
          />
          
          <p className="text-lg text-stone-600 mb-6">
            Interested in working with us on your next project?
          </p>
          
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-stone-900 text-white px-8 py-4 rounded-full font-medium tracking-wide hover:bg-stone-800 transition-colors duration-300"
            >
              Start Your Project
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </Section>
  );
}