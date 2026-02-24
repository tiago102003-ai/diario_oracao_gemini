'use client';

import { useState, useCallback } from 'react';

interface PinLockOverlayProps {
  onUnlock: (pin: string) => boolean;
  lockAfterMinutes?: number;
}

export function PinLockOverlay({ onUnlock, lockAfterMinutes = 5 }: PinLockOverlayProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      if (onUnlock(pin)) {
        setPin('');
      } else {
        setError('PIN incorreto');
      }
    },
    [pin, onUnlock]
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm">
      <div className="w-full max-w-xs rounded border border-border bg-card p-6 shadow-lg">
        <h2 className="mb-4 text-lg font-medium text-card-foreground">Desbloquear</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Digite seu PIN para continuar
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
            placeholder="••••••"
            className="rounded border border-input bg-background px-4 py-2 text-center text-lg tracking-widest"
            autoFocus
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            className="rounded border border-primary bg-primary px-4 py-2 text-primary-foreground hover:opacity-90"
          >
            Desbloquear
          </button>
        </form>
      </div>
    </div>
  );
}
