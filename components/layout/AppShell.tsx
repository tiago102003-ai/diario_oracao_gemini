'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PinLockProvider } from '@/components/auth/PinLockProvider';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <PinLockProvider>
      <div className="flex min-h-screen flex-col">
        <header className="border-b border-border bg-card px-4 py-3">
          <nav className="flex items-center justify-between">
            <Link href="/dashboard" className="font-medium text-foreground">
              Diário de Oração
            </Link>
            <Link href="/dashboard/settings" className="text-sm text-muted-foreground hover:text-foreground">
              Configurações
            </Link>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border bg-card px-4 py-2 text-center text-xs text-muted-foreground">
          Ecossistema confessional cristão
        </footer>
      </div>
    </PinLockProvider>
  );
}
