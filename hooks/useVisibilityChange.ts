'use client';

import { useEffect } from 'react';

/**
 * Invokes callback when document becomes visible (e.g. user returns to tab).
 * Use with Capacitor App.addListener('appStateChange') for native resume.
 */
export function useVisibilityChange(callback: () => void) {
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        callback();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [callback]);
}
