import { Section } from '../Section';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';

interface Testimonial {
  id: number;
  client_name: string;
  client_title: string;
  message: string;
  rating: number;
}

export function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      client_name: 'Sarah Mitchell',
      client_title: 'Homeowner, Luxury Villa Project',
      message: 'Vision Studio transformed our vision into reality with exceptional attention to detail. Their innovative design approach and commitment to sustainability exceeded all our expectations. The team was professional, responsive, and truly understood our needs.',
      rating: 5
    },
    {
      id: 2,
      client_name: 'Robert Chen',
      client_title: 'CEO, TechHub Innovation Center',
      message: 'Working with Vision Studio on our corporate headquarters was an outstanding experience. They delivered a modern, functional space that perfectly reflects our company culture. Their expertise in commercial architecture is unmatched.',
      rating: 5
    },
    {
      id: 3,
      client_name: 'Emily Rodriguez',
      client_title: 'Director, Green Valley Community',
      message: 'Vision Studio brought creativity and professionalism to our urban planning project. Their sustainable design solutions and collaborative approach made the entire process smooth and enjoyable. Highly recommend their services!',
      rating: 5
    },
    {
      id: 4,
      client_name: 'Michael Thompson',
      client_title: 'Owner, Riverside Restaurant',
      message: 'The interior design work by Vision Studio completely transformed our restaurant space. Their ability to blend aesthetics with functionality is remarkable. Our customers love the new ambiance, and business has never been better.',
      rating: 5
    },
    {
      id: 5,
      client_name: 'Jennifer Park',
      client_title: 'Principal, Oakwood School',
      message: 'Vision Studio designed our new school building with students and teachers in mind. The spaces are bright, inspiring, and perfectly suited for modern education. Their attention to safety and accessibility was exemplary.',
      rating: 5
    },
    {
      id: 6,
      client_name: 'David Williams',
      client_title: 'Developer, Skyline Apartments',
      message: 'Vision Studio architectural expertise helped us create a residential complex that stands out in the market. Their innovative use of space and modern design elements have made our project a huge success. Exceptional work!',
      rating: 5
    }
  ];

  // Duplicate testimonials multiple times for seamless infinite loop
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

  return (
    <Section id="testimonials" background="white" padding="xl">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-6"
        >
          Client Testimonials
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-stone-600 leading-relaxed"
        >
          Hear from those who have experienced our commitment to excellence firsthand.
        </motion.p>
      </div>

      {/* Horizontal Scrolling Container */}
      <div className="relative overflow-hidden py-8">
        <motion.div
          className="flex gap-8"
          animate={{
            x: [0, -(400 + 32) * testimonials.length],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <motion.div
              key={`${testimonial.id}-${index}`}
              className="bg-white p-8 relative hover:shadow-2xl transition-all duration-300 flex-shrink-0 w-[400px] rounded-2xl shadow-xl border border-stone-100"
              whileHover={{ scale: 1.05, y: -8 }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <Quote className="text-white" size={24} />
              </div>

              {/* Rating Stars */}
              <div className="flex gap-1 mb-4 mt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 fill-yellow-400"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial Message */}
              <p className="text-stone-700 leading-relaxed mb-6 italic text-base">
                "{testimonial.message}"
              </p>

              {/* Client Info */}
              <div className="border-t border-stone-200 pt-6 mt-auto">
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {testimonial.client_name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-stone-900 text-lg">
                      {testimonial.client_name}
                    </div>
                    <div className="text-sm text-stone-500 mt-1">
                      {testimonial.client_title}
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-blue-50 to-transparent rounded-tl-full opacity-50"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
