import { useEffect } from 'react';

interface ImagePreloaderProps {
  images: string[];
}

export function ImagePreloader({ images }: ImagePreloaderProps) {
  useEffect(() => {
    // Preload critical images
    images.forEach((src) => {
      const img = new Image();
      
      // Optimize Unsplash URLs for preloading
      if (src.includes('unsplash.com')) {
        const url = new URL(src);
        url.searchParams.set('w', '800');
        url.searchParams.set('auto', 'format');
        url.searchParams.set('fit', 'crop');
        url.searchParams.set('q', '80');
        img.src = url.toString();
      } else {
        img.src = src;
      }
    });
  }, [images]);

  return null;
}

// Hook for preloading images
export function useImagePreloader(images: string[]) {
  useEffect(() => {
    const preloadImages = images.map((src) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = reject;
        
        if (src.includes('unsplash.com')) {
          const url = new URL(src);
          url.searchParams.set('w', '800');
          url.searchParams.set('auto', 'format');
          url.searchParams.set('fit', 'crop');
          url.searchParams.set('q', '80');
          img.src = url.toString();
        } else {
          img.src = src;
        }
      });
    });

    Promise.allSettled(preloadImages);
  }, [images]);
}