import { motion } from 'framer-motion';
import { WifiOff, RefreshCw, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NetworkError() {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-stone-100 to-stone-200 flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full"
      >
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
          {/* Animated Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, type: "spring", bounce: 0.5 }}
            className="inline-flex items-center justify-center w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-red-100 to-orange-100 rounded-full mb-6 md:mb-8"
          >
            <motion.div
              animate={{ 
                rotate: [0, -10, 10, -10, 0],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1
              }}
            >
              <WifiOff size={48} className="text-red-600 md:w-16 md:h-16" />
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-4"
          >
            Connection Lost
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-base md:text-lg text-stone-600 mb-8 leading-relaxed max-w-md mx-auto"
          >
            It seems your internet connection is having trouble. Please check your network and try again.
          </motion.p>

          {/* Troubleshooting Tips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-stone-50 rounded-2xl p-6 mb-8 text-left"
          >
            <h3 className="font-semibold text-stone-900 mb-3 text-sm uppercase tracking-wide">
              Quick Fixes
            </h3>
            <ul className="space-y-2 text-sm text-stone-600">
              <li className="flex items-start">
                <span className="text-stone-400 mr-2">•</span>
                <span>Check if your WiFi or mobile data is turned on</span>
              </li>
              <li className="flex items-start">
                <span className="text-stone-400 mr-2">•</span>
                <span>Try turning airplane mode on and off</span>
              </li>
              <li className="flex items-start">
                <span className="text-stone-400 mr-2">•</span>
                <span>Restart your router or modem</span>
              </li>
              <li className="flex items-start">
                <span className="text-stone-400 mr-2">•</span>
                <span>Check if other websites are loading</span>
              </li>
            </ul>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              className="inline-flex items-center justify-center px-8 py-4 bg-stone-900 text-white rounded-full font-medium hover:bg-stone-800 transition-colors duration-300 shadow-lg"
            >
              <RefreshCw size={20} className="mr-2" />
              Try Again
            </motion.button>

            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-stone-900 rounded-full font-medium border-2 border-stone-200 hover:border-stone-900 transition-colors duration-300"
              >
                <Home size={20} className="mr-2" />
                Go Home
              </motion.button>
            </Link>
          </motion.div>

          {/* Status Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-8 pt-8 border-t border-stone-200"
          >
            <div className="flex items-center justify-center space-x-2 text-sm text-stone-500">
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity
                }}
                className="w-2 h-2 bg-red-500 rounded-full"
              />
              <span>Offline Mode</span>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute top-20 left-10 w-32 h-32 bg-red-200 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-orange-200 rounded-full blur-3xl" />
        </motion.div>
      </motion.div>
    </div>
  );
}
