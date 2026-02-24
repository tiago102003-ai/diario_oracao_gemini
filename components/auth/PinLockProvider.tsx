'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { PinLockOverlay } from './PinLockOverlay';
import { useVisibilityChange } from '@/hooks/useVisibilityChange';

const LOCK_AFTER_MS = 5 * 60 * 1000; // 5 minutes
const PIN_STORAGE_KEY = 'pin_hash';
const LAST_VALIDATED_KEY = 'pin_last_validated';

interface PinLockContextValue {
  isLocked: boolean;
  unlock: (pin: string) => boolean;
  setPinHash: (hash: string) => void;
}

const PinLockContext = createContext<PinLockContextValue | null>(null);

export function usePinLock() {
  const ctx = useContext(PinLockContext);
  if (!ctx) throw new Error('usePinLock must be used within PinLockProvider');
  return ctx;
}

export function PinLockProvider({ children }: { children: React.ReactNode }) {
  const [isLocked, setIsLocked] = useState(false);
  const [pinHash, setPinHashState] = useState<string | null>(null);

  const setPinHash = useCallback((hash: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(PIN_STORAGE_KEY, hash);
      setPinHashState(hash);
    }
  }, []);

  const unlock = useCallback(
    (pin: string): boolean => {
      if (typeof window === 'undefined') return false;
      const stored = localStorage.getItem(PIN_STORAGE_KEY);
      if (!stored) {
        setIsLocked(false);
        return true;
      }
      // Placeholder: compare with stored hash (use Web Crypto or bcrypt in production)
      const matches = stored === pin; // Replace with proper hash comparison
      if (matches) {
        localStorage.setItem(LAST_VALIDATED_KEY, Date.now().toString());
        setIsLocked(false);
        return true;
      }
      return false;
    },
    []
  );

  const checkLock = useCallback(() => {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem(PIN_STORAGE_KEY);
    if (!stored) {
      setIsLocked(false);
      return;
    }
    const last = localStorage.getItem(LAST_VALIDATED_KEY);
    const lastMs = last ? parseInt(last, 10) : 0;
    if (Date.now() - lastMs > LOCK_AFTER_MS) {
      setIsLocked(true);
    }
  }, []);

  useVisibilityChange(checkLock);

  const value: PinLockContextValue = {
    isLocked,
    unlock,
    setPinHash,
  };

  return (
    <PinLockContext.Provider value={value}>
      {children}
      {isLocked && <PinLockOverlay onUnlock={unlock} />}
    </PinLockContext.Provider>
  );
}
