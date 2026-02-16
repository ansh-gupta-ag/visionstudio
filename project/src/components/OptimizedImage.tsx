import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  placeholder?: string;
  sizes?: string;
}

export function OptimizedImage({
  src,
  alt,
  className = '',
  width,
  height,
  priority = false,
  placeholder = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PC9zdmc+',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '50px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority]);

  // Generate optimized Unsplash URLs
  const getOptimizedUrl = (originalUrl: string, w?: number, h?: number) => {
    if (!originalUrl.includes('unsplash.com')) return originalUrl;
    
    const url = new URL(originalUrl);
    
    // Add optimization parameters
    if (w) url.searchParams.set('w', w.toString());
    if (h) url.searchParams.set('h', h.toString());
    url.searchParams.set('auto', 'format');
    url.searchParams.set('fit', 'crop');
    url.searchParams.set('q', '80');
    
    return url.toString();
  };

  // Generate WebP version for supported browsers
  const getWebPUrl = (originalUrl: string) => {
    if (!originalUrl.includes('unsplash.com')) return originalUrl;
    
    const url = new URL(originalUrl);
    url.searchParams.set('fm', 'webp');
    return url.toString();
  };

  const optimizedSrc = getOptimizedUrl(src, width, height);
  const webpSrc = getWebPUrl(optimizedSrc);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setError(true);
    setIsLoaded(true);
  };

  return (
    <div className={`relative overflow-hidden ${className}`} ref={imgRef}>
      {/* Placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-stone-200 animate-pulse">
          <img
            src={placeholder}
            alt=""
            className="w-full h-full object-cover opacity-50"
          />
        </div>
      )}

      {/* Main Image */}
      {isInView && (
        <motion.picture
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="block w-full h-full"
        >
          {/* WebP source for modern browsers */}
          <source srcSet={webpSrc} type="image/webp" />
          
          {/* Fallback image */}
          <img
            src={error ? placeholder : optimizedSrc}
            alt={alt}
            className="w-full h-full object-cover"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            sizes={sizes}
            onLoad={handleLoad}
            onError={handleError}
            width={width}
            height={height}
          />
        </motion.picture>
      )}

      {/* Loading indicator */}
      {!isLoaded && isInView && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-stone-300 border-t-stone-600 rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
}