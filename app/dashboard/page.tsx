import Link from 'next/link';

export default function DashboardPage() {
  const modules = [
    { href: '/dashboard/prayers', label: 'Timeline de Oração' },
    { href: '/dashboard/crisis', label: 'Inventário de Crises' },
    { href: '/dashboard/fasting', label: 'Rastreador de Jejum' },
    { href: '/dashboard/temptations', label: 'Gestão de Tentações' },
    { href: '/dashboard/board', label: 'Quadro de Oração' },
    { href: '/dashboard/settings', label: 'Configurações' },
  ];

  return (
    <main className="flex flex-col gap-6 p-6">
      <h1 className="text-xl font-medium">Painel</h1>
      <nav className="grid gap-3 sm:grid-cols-2">
        {modules.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="rounded border border-border bg-card p-4 text-card-foreground hover:bg-muted"
          >
            {label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
