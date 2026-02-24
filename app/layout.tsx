import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Diário de Oração',
  description: 'Ecossistema multiplataforma para o público espiritualizado e confessional cristão',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
