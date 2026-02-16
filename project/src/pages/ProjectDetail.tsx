import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Ruler, CheckCircle } from 'lucide-react';
import { SEO } from '../components/SEO';
import { OptimizedImage } from '../components/OptimizedImage';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  location: string;
  year: number;
  area: string;
  image_url: string;
  images?: string[];
  highlights?: string[];
}

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  // Hardcoded project data matching Portfolio section
  const projects: Project[] = [
    {
      id: 1,
      title: 'Modern Villa Residence',
      category: 'Residential',
      description: 'A contemporary family home featuring sustainable design principles and innovative spatial arrangements. This project showcases the perfect blend of modern architecture with environmental consciousness, incorporating solar panels, rainwater harvesting systems, and energy-efficient materials throughout. The open-plan design maximizes natural light while maintaining privacy, creating a harmonious living environment for the modern family.',
      location: 'Beverly Hills, CA',
      year: 2023,
      area: '4,500 sq ft',
      image_url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      highlights: [
        'LEED Platinum Certification',
        'Solar Panel Integration',
        'Smart Home Technology',
        'Rainwater Harvesting System',
        'Natural Ventilation Design',
        'Sustainable Material Selection'
      ]
    },
    {
      id: 2,
      title: 'Corporate Headquarters',
      category: 'Commercial',
      description: 'A state-of-the-art office building designed for collaboration and productivity in the modern workplace. This 25,000 square foot headquarters features flexible workspaces, advanced technology integration, and wellness-focused amenities. The design promotes employee well-being through biophilic elements, natural lighting, and innovative air circulation systems.',
      location: 'Downtown LA, CA',
      year: 2023,
      area: '25,000 sq ft',
      image_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      highlights: [
        'Flexible Workspace Design',
        'Advanced Technology Integration',
        'Wellness-Focused Amenities',
        'Biophilic Design Elements',
        'Energy-Efficient Systems',
        'Collaborative Spaces'
      ]
    },
    {
      id: 3,
      title: 'University Library',
      category: 'Institutional',
      description: 'An innovative learning space that combines traditional library functions with modern technology and collaborative learning environments. The design creates quiet study areas alongside dynamic group spaces, incorporating cutting-edge digital resources while maintaining the contemplative atmosphere essential for academic pursuits.',
      location: 'Stanford, CA',
      year: 2022,
      area: '15,000 sq ft',
      image_url: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=800&h=600&fit=crop&auto=format',
      images: [
        'https://images.unsplash.com/photo-1568667256549-094345857637?w=800&h=600&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&h=600&fit=crop&auto=format'
      ],
      highlights: [
        'Digital Learning Integration',
        'Quiet Study Zones',
        'Collaborative Learning Spaces',
        'Advanced Acoustics Design',
        'Sustainable Materials',
        'Accessibility Compliance'
      ]
    },
    {
      id: 4,
      title: 'Luxury Penthouse',
      category: 'Residential',
      description: 'An exclusive penthouse apartment with panoramic city views and premium finishes throughout. This sophisticated residence features floor-to-ceiling windows, custom millwork, and high-end appliances, creating an urban oasis that maximizes both luxury and functionality in a compact footprint.',
      location: 'Manhattan, NY',
      year: 2023,
      area: '3,200 sq ft',
      image_url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      highlights: [
        'Panoramic City Views',
        'Premium Finishes',
        'Custom Millwork',
        'High-End Appliances',
        'Smart Home Integration',
        'Private Terrace Access'
      ]
    },
    {
      id: 5,
      title: 'Retail Complex',
      category: 'Commercial',
      description: 'A mixed-use development combining retail, dining, and entertainment in an urban setting. This vibrant complex creates a destination that serves the community while maximizing commercial potential through innovative space planning and pedestrian-friendly design.',
      location: 'Miami, FL',
      year: 2022,
      area: '50,000 sq ft',
      image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      highlights: [
        'Mixed-Use Development',
        'Pedestrian-Friendly Design',
        'Community-Focused Spaces',
        'Retail Optimization',
        'Entertainment Integration',
        'Sustainable Urban Planning'
      ]
    },
    {
      id: 6,
      title: 'Future City Concept',
      category: 'Conceptual',
      description: 'A visionary design exploring sustainable urban living and green architecture for future cities. This conceptual project reimagines urban density through vertical gardens, renewable energy integration, and community-centered design principles that prioritize both environmental sustainability and human well-being.',
      location: 'Concept Design',
      year: 2024,
      area: 'Master Plan',
      image_url: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1518005020951-eccb494ad742?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      highlights: [
        'Vertical Garden Integration',
        'Renewable Energy Systems',
        'Community-Centered Design',
        'Zero-Waste Planning',
        'Smart City Technology',
        'Climate-Responsive Architecture'
      ]
    },
    {
      id: 7,
      title: 'Community Center',
      category: 'Institutional',
      description: 'A vibrant community hub designed to bring people together through shared spaces and activities. This project creates flexible environments that can adapt to various community needs while fostering social interaction and cultural exchange through thoughtful architectural design.',
      location: 'Portland, OR',
      year: 2023,
      area: '8,500 sq ft',
      image_url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      highlights: [
        'Flexible Multi-Purpose Spaces',
        'Community-Focused Design',
        'Cultural Exchange Areas',
        'Accessible Design Features',
        'Sustainable Operations',
        'Local Material Usage'
      ]
    },
    {
      id: 8,
      title: 'Eco-Friendly Office',
      category: 'Commercial',
      description: 'A LEED Platinum certified office building showcasing the latest in sustainable design technology. This project demonstrates how commercial architecture can achieve both environmental excellence and workplace productivity through innovative green building strategies.',
      location: 'Seattle, WA',
      year: 2022,
      area: '18,000 sq ft',
      image_url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      highlights: [
        'LEED Platinum Certification',
        'Net-Zero Energy Design',
        'Green Roof System',
        'Natural Daylighting',
        'Recycled Materials',
        'Water Conservation Systems'
      ]
    },
    {
      id: 9,
      title: 'Smart Home Design',
      category: 'Conceptual',
      description: 'An innovative residential concept integrating IoT technology with sustainable living principles. This forward-thinking design explores how smart home technology can enhance daily life while minimizing environmental impact through intelligent systems and responsive architecture.',
      location: 'Concept Design',
      year: 2024,
      area: '2,800 sq ft',
      image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1518005020951-eccb494ad742?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      highlights: [
        'IoT Technology Integration',
        'Automated Climate Control',
        'Energy Management Systems',
        'Security Integration',
        'Sustainable Materials',
        'Adaptive Living Spaces'
      ]
    }
  ];

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    
    const foundProject = projects.find(p => p.id === parseInt(id));
    setProject(foundProject || null);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="h-12 w-12 border-4 border-stone-300 border-t-stone-900 rounded-full"
        />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-stone-900 mb-4">Project not found</h2>
          <Link to="/portfolio">
            <button className="text-stone-600 hover:text-stone-900 flex items-center mx-auto">
              <ArrowLeft size={20} className="mr-2" />
              Back to Portfolio
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const allImages = [project.image_url, ...(project.images || [])];

  return (
    <div className="pt-16">
      <SEO 
        title={`${project.title} - Project Details | Vision Studio`}
        description={`Explore ${project.title}, a ${project.category.toLowerCase()} project by Vision Studio. ${project.description.substring(0, 150)}...`}
        keywords={`${project.title}, ${project.category}, architecture project, Vision Studio, ${project.location}`}
      />
      
      {/* Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden">
        <OptimizedImage
          src={allImages[selectedImage]}
          alt={project.title}
          className="w-full h-full"
          priority={true}
          width={2000}
          height={1200}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Back button */}
        <Link to="/portfolio">
          <motion.button
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="absolute top-4 left-4 md:top-8 md:left-8 bg-white/90 backdrop-blur-sm text-stone-900 px-4 py-2 md:px-6 md:py-3 rounded-full font-medium flex items-center shadow-lg hover:bg-white transition-colors duration-300 text-sm md:text-base"
          >
            <ArrowLeft size={18} className="mr-2" />
            <span className="hidden sm:inline">Back to Portfolio</span>
            <span className="sm:hidden">Back</span>
          </motion.button>
        </Link>

        {/* Project title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 lg:p-12">
          <div className="max-w-7xl mx-auto">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block text-xs uppercase tracking-widest text-white/90 mb-2 md:mb-4 font-medium bg-white/20 backdrop-blur-sm px-3 py-1 md:px-4 md:py-2 rounded-full"
            >
              {project.category}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-2 md:mb-4"
              style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
            >
              {project.title}
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Image thumbnails */}
      {allImages.length > 1 && (
        <div className="bg-stone-100 py-4 md:py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-2 md:gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {allImages.map((img, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-16 h-16 md:w-24 md:h-24 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    selectedImage === index
                      ? 'border-stone-900 shadow-lg'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <OptimizedImage
                    src={img}
                    alt={`${project.title} ${index + 1}`}
                    className="w-full h-full"
                    width={200}
                    height={200}
                    sizes="(max-width: 768px) 64px, 96px"
                  />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Project details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Main content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-stone-900 mb-4 md:mb-6">
                Project Overview
              </h2>
              <p className="text-base md:text-lg text-stone-600 leading-relaxed mb-6 md:mb-8">
                {project.description}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <div className="mb-6 md:mb-8">
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-stone-900 mb-4">
                    Key Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    {project.highlights.map((highlight, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-1" />
                        <span className="text-sm md:text-base text-stone-700">{highlight}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-stone-50 rounded-2xl p-6 md:p-8 lg:sticky lg:top-24"
            >
              <h3 className="font-serif text-xl md:text-2xl font-bold text-stone-900 mb-6">
                Project Details
              </h3>
              
              <div className="space-y-6">
                {project.location && (
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-500 mb-1">Location</p>
                      <p className="text-stone-900 font-medium">{project.location}</p>
                    </div>
                  </div>
                )}

                {project.year && (
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar size={20} className="text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-500 mb-1">Year</p>
                      <p className="text-stone-900 font-medium">{project.year}</p>
                    </div>
                  </div>
                )}

                {project.area && (
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Ruler size={20} className="text-amber-600" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-500 mb-1">Area</p>
                      <p className="text-stone-900 font-medium">{project.area}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-8 border-t border-stone-200">
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-stone-900 text-white px-6 py-3 md:py-4 rounded-full font-medium hover:bg-stone-800 transition-colors duration-300 text-sm md:text-base"
                  >
                    Start Your Project
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
