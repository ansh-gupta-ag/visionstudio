import { useEffect, useState } from 'react';
import { NetworkError } from '../pages/NetworkError';

interface NetworkDetectorProps {
  children: React.ReactNode;
}

export function NetworkDetector({ children }: NetworkDetectorProps) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showOffline, setShowOffline] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowOffline(false);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowOffline(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check initial status
    if (!navigator.onLine) {
      setShowOffline(true);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (showOffline && !isOnline) {
    return <NetworkError />;
  }

  return <>{children}</>;
}
