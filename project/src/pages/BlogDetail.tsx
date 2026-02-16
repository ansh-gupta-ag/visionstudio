import { motion } from 'framer-motion';
import { Calendar, User, Clock, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { OptimizedImage } from '../components/OptimizedImage';

interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export function BlogDetail() {
  const { id } = useParams();

  // Sample blog posts data (in real app, fetch from API)
  const blogPosts: Record<number, BlogPost> = {
    1: {
      id: 1,
      title: 'The Future of Sustainable Architecture',
      content: `
        <p>Sustainable architecture is no longer just a trend—it's becoming the standard for modern building design. As we face increasing environmental challenges, architects and designers are reimagining how we create spaces that harmonize with nature rather than work against it.</p>

        <h2>The Rise of Green Building</h2>
        <p>Over the past decade, we've witnessed a remarkable shift in how buildings are designed and constructed. Green building practices have evolved from niche concepts to mainstream requirements, driven by both environmental necessity and economic benefits.</p>

        <p>Modern sustainable architecture incorporates several key principles:</p>
        <ul>
          <li><strong>Energy Efficiency:</strong> Utilizing passive solar design, high-performance insulation, and smart building systems to minimize energy consumption.</li>
          <li><strong>Renewable Energy Integration:</strong> Incorporating solar panels, wind turbines, and geothermal systems to generate clean energy on-site.</li>
          <li><strong>Water Conservation:</strong> Implementing rainwater harvesting, greywater recycling, and efficient plumbing fixtures.</li>
          <li><strong>Sustainable Materials:</strong> Choosing locally sourced, recycled, and low-impact materials that reduce the building's carbon footprint.</li>
        </ul>

        <h2>Innovative Technologies</h2>
        <p>Technology plays a crucial role in advancing sustainable architecture. Smart building management systems can optimize energy use in real-time, while advanced materials like self-healing concrete and transparent solar panels are opening new possibilities for eco-friendly design.</p>

        <p>Building Information Modeling (BIM) allows architects to simulate a building's environmental performance before construction begins, enabling data-driven decisions that maximize sustainability.</p>

        <h2>The Human Element</h2>
        <p>Sustainable architecture isn't just about environmental metrics—it's about creating healthier, more comfortable spaces for people. Natural lighting, improved air quality, and biophilic design elements contribute to occupant well-being and productivity.</p>

        <p>Studies have shown that buildings designed with sustainability in mind can improve occupant health, reduce sick days, and increase overall satisfaction with the space.</p>

        <h2>Looking Ahead</h2>
        <p>The future of sustainable architecture is bright and full of possibilities. As technology advances and our understanding of environmental systems deepens, we'll continue to push the boundaries of what's possible in green building design.</p>

        <p>From carbon-neutral buildings to regenerative architecture that actively improves the environment, the next generation of sustainable design will transform how we think about the built environment.</p>

        <p>At Vision Studio, we're committed to leading this transformation, creating buildings that not only minimize harm but actively contribute to a healthier planet for future generations.</p>
      `,
      author: 'Sarah Johnson',
      date: 'Feb 1, 2026',
      readTime: '5 min read',
      category: 'Sustainability',
      image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=2000&h=1200&fit=crop&auto=format'
    },
    2: {
      id: 2,
      title: 'Minimalist Design: Less is More',
      content: `
        <p>In a world of constant stimulation and clutter, minimalist design offers a refreshing approach to creating spaces that breathe. This philosophy, rooted in the principle that "less is more," has become increasingly relevant in modern architecture.</p>

        <h2>The Philosophy of Minimalism</h2>
        <p>Minimalist design isn't about deprivation—it's about intentionality. Every element in a minimalist space serves a purpose, whether functional or aesthetic. This approach creates environments that are calm, focused, and timeless.</p>

        <h2>Key Principles</h2>
        <p>Successful minimalist design relies on several core principles that work together to create harmonious spaces.</p>
      `,
      author: 'Michael Chen',
      date: 'Jan 28, 2026',
      readTime: '4 min read',
      category: 'Design',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&h=1200&fit=crop&auto=format'
    },
    3: {
      id: 3,
      title: 'Smart Homes: Technology Meets Architecture',
      content: `
        <p>The integration of smart technology into residential architecture is revolutionizing how we interact with our living spaces. From automated climate control to intelligent security systems, smart homes are becoming the new standard in modern living.</p>

        <h2>The Smart Home Revolution</h2>
        <p>Today's smart homes go far beyond simple automation. They learn from our habits, anticipate our needs, and create personalized environments that enhance comfort and efficiency.</p>
      `,
      author: 'Emily Rodriguez',
      date: 'Jan 25, 2026',
      readTime: '6 min read',
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=2000&h=1200&fit=crop&auto=format'
    }
  };

  const post = blogPosts[Number(id)] || blogPosts[1];

  const relatedPosts = [
    {
      id: 4,
      title: 'Urban Planning for Growing Cities',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=300&fit=crop&auto=format'
    },
    {
      id: 5,
      title: 'Biophilic Design: Bringing Nature Indoors',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&h=300&fit=crop&auto=format'
    },
    {
      id: 6,
      title: 'Adaptive Reuse: Transforming Old Spaces',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop&auto=format'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title={`${post.title} | Vision Studio Blog`}
        description={post.content.substring(0, 160).replace(/<[^>]*>/g, '')}
        keywords={`${post.category.toLowerCase()}, architecture, design, ${post.title.toLowerCase()}`}
        type="article"
      />
      {/* Hero Image */}
      <div className="relative h-[60vh] overflow-hidden">
        <OptimizedImage
          src={post.image}
          alt={post.title}
          className="w-full h-full"
          priority={true}
          width={2000}
          height={1200}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Back Button */}
        <Link
          to="/blog"
          className="absolute top-8 left-8 flex items-center space-x-2 text-white bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/30 transition-all duration-300"
        >
          <ArrowLeft size={20} />
          <span>Back to Blog</span>
        </Link>

        {/* Category Badge */}
        <div className="absolute top-8 right-8">
          <span className="bg-white text-stone-900 px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
            {post.category}
          </span>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-2xl p-8 md:p-12"
        >
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-stone-600 mb-8 pb-8 border-b border-stone-200">
            <div className="flex items-center space-x-2">
              <User size={18} />
              <span className="font-medium">{post.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar size={18} />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock size={18} />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="flex items-center space-x-4 mb-8">
            <span className="text-stone-600 font-medium">Share:</span>
            <motion.a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
            >
              <Facebook size={18} />
            </motion.a>
            <motion.a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center hover:bg-sky-600 transition-colors"
            >
              <Twitter size={18} />
            </motion.a>
            <motion.a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-blue-700 text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors"
            >
              <Linkedin size={18} />
            </motion.a>
            <motion.button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: post.title,
                    text: post.title,
                    url: window.location.href,
                  }).catch((error) => console.log('Error sharing:', error));
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Link copied to clipboard!');
                }
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-stone-200 text-stone-700 rounded-full flex items-center justify-center hover:bg-stone-300 transition-colors"
            >
              <Share2 size={18} />
            </motion.button>
          </div>

          {/* Article Content */}
          <div 
            className="prose prose-lg max-w-none prose-headings:text-stone-900 prose-headings:font-bold prose-p:text-stone-700 prose-p:leading-relaxed prose-a:text-blue-600 prose-strong:text-stone-900 prose-ul:text-stone-700"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Author Bio */}
          <div className="mt-12 pt-8 border-t border-stone-200">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {post.author.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-stone-900 mb-1">{post.author}</h3>
                <p className="text-stone-600">
                  Senior Architect at Vision Studio with over 10 years of experience in sustainable design and urban planning.
                </p>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Related Posts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 mb-16"
        >
          <h2 className="text-3xl font-bold text-stone-900 mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((related, index) => (
              <Link
                key={related.id}
                to={`/blog/${related.id}`}
                className="group"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <OptimizedImage
                      src={related.image}
                      alt={related.title}
                      className="w-full h-full"
                      width={400}
                      height={300}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-stone-900 group-hover:text-blue-600 transition-colors duration-300">
                      {related.title}
                    </h3>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
