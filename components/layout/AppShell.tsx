'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PinLockProvider } from '@/components/auth/PinLockProvider';
import { createClient } from '@/lib/supabase/client';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
    router.push('/');
  }

  return (
    <PinLockProvider>
      <div className="flex min-h-screen flex-col">
        <header className="border-b border-border bg-card px-4 py-3">
          <nav className="flex items-center justify-between">
            <Link href="/dashboard" className="font-medium text-foreground">
              Diário de Oração
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/dashboard/settings" className="text-sm text-muted-foreground hover:text-foreground">
                Configurações
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Sair
              </button>
            </div>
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
