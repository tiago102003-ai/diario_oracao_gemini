import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <h1 className="text-2xl font-medium text-foreground">Diário de Oração</h1>
      <nav className="flex gap-4">
        <Link
          href="/login"
          className="rounded border border-border bg-card px-4 py-2 text-card-foreground hover:bg-muted"
        >
          Entrar
        </Link>
        <Link
          href="/register"
          className="rounded border border-primary bg-primary px-4 py-2 text-primary-foreground hover:opacity-90"
        >
          Cadastrar
        </Link>
        <Link
          href="/dashboard"
          className="rounded border border-border bg-card px-4 py-2 text-card-foreground hover:bg-muted"
        >
          Painel
        </Link>
      </nav>
    </main>
  );
}
