import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = { title: 'Первый проект Next.js', description: 'Практическая работа №1.2' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ru"><body>
    <header><nav aria-label="Главное меню">
      <Link href="/">Главная</Link><Link href="/about">О проекте</Link>
      <Link href="/blog/nextjs-vvedenie">Первая статья</Link><Link href="/api/hello">API</Link>
    </nav></header>
    <main>{children}</main>
  </body></html>;
}
