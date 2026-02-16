import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { SEO } from '../components/SEO';
import { OptimizedImage } from '../components/OptimizedImage';
import { useState, useMemo } from 'react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export function Blog() {
  const [visiblePosts, setVisiblePosts] = useState(6);
  const [activeCategory, setActiveCategory] = useState('All');

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'The Future of Sustainable Architecture',
      excerpt: 'Exploring innovative approaches to eco-friendly building design and how they shape our urban landscapes for generations to come.',
      author: 'Sarah Johnson',
      date: 'Feb 1, 2026',
      readTime: '5 min read',
      category: 'Sustainability',
      image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 2,
      title: 'Minimalist Design: Less is More',
      excerpt: 'Discover how minimalist principles create spaces that are both functional and aesthetically pleasing, emphasizing quality over quantity.',
      author: 'Michael Chen',
      date: 'Jan 28, 2026',
      readTime: '4 min read',
      category: 'Design',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 3,
      title: 'Smart Homes: Technology Meets Architecture',
      excerpt: 'How modern technology integration is revolutionizing residential design and creating more efficient, comfortable living spaces.',
      author: 'Emily Rodriguez',
      date: 'Jan 25, 2026',
      readTime: '6 min read',
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 4,
      title: 'Urban Planning for Growing Cities',
      excerpt: 'Strategies for creating livable, sustainable urban environments that accommodate population growth while preserving quality of life.',
      author: 'David Park',
      date: 'Jan 22, 2026',
      readTime: '7 min read',
      category: 'Urban Planning',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 5,
      title: 'Biophilic Design: Bringing Nature Indoors',
      excerpt: 'The science and art of incorporating natural elements into architectural design to enhance well-being and productivity.',
      author: 'Lisa Thompson',
      date: 'Jan 18, 2026',
      readTime: '5 min read',
      category: 'Design',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&auto=format'
    },
    {
      id: 6,
      title: 'Adaptive Reuse: Transforming Old Spaces',
      excerpt: 'Creative approaches to repurposing historic buildings and industrial spaces for modern use while preserving their character.',
      author: 'James Wilson',
      date: 'Jan 15, 2026',
      readTime: '6 min read',
      category: 'Renovation',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&auto=format'
    }
  ];

  const categories = ['All', 'Sustainability', 'Design', 'Technology', 'Urban Planning', 'Renovation'];

  // Filter posts based on active category
  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') {
      return blogPosts;
    }
    return blogPosts.filter(post => post.category === activeCategory);
  }, [activeCategory, blogPosts]);

  const displayedFilteredPosts = filteredPosts.slice(0, visiblePosts);
  const hasMoreFilteredPosts = visiblePosts < filteredPosts.length;

  const loadMore = () => {
    setVisiblePosts(prev => Math.min(prev + 6, filteredPosts.length));
  };

  const handleCategoryFilter = (category: string) => {
    setActiveCategory(category);
    setVisiblePosts(6); // Reset to show first 6 posts
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-white">
      <SEO 
        title="Architecture Blog - Design Insights, Trends & Ideas | Vision Studio"
        description="Explore Vision Studio's blog for the latest insights on sustainable design, architectural trends, urban planning, and innovative building solutions."
        keywords="architecture blog, design trends, sustainable architecture articles, building design insights, architectural news, design inspiration"
      />
      <PageHeader
        subtitle="Insights & Ideas"
        title="Our Blog"
        description="Explore the latest trends, insights, and stories from the world of architecture and design."
        backgroundImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCategoryFilter(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-stone-900 text-white shadow-lg'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedFilteredPosts.map((post, index) => (
            <Link key={post.id} to={`/blog/${post.id}`}>
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer h-full"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <OptimizedImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full"
                    width={800}
                    height={400}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/95 backdrop-blur-sm text-stone-900 px-4 py-1.5 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-stone-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-stone-600 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-xs text-stone-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <User size={14} />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{post.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Read More Link */}
                  <div className="inline-flex items-center text-sm font-semibold text-blue-600 group-hover:text-blue-700 group-hover:gap-2 transition-all duration-300">
                    Read More
                    <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>

        {/* Load More Button - Only show if there are more posts */}
        {hasMoreFilteredPosts && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-16 text-center"
          >
            <motion.button
              onClick={loadMore}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-stone-900 text-white rounded-full font-semibold hover:bg-stone-800 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Load More Articles
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
