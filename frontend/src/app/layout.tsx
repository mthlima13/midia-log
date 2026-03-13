import type { Metadata } from 'next';
import * as google from 'next/font/google';
import './globals.css';

const inter = google.Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MidiaLog - Seu Catálogo de Mídias',
  description: 'Organize seus livros, filmes, séries e músicas favoritos.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
