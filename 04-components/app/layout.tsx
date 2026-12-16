import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata = { title: 'Server и Client Components' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ru"><body>
    <header><nav aria-label="Главное меню">
      <Link href="/">Главная</Link>
      <Link href="/server-demo">Сервер</Link>
      <Link href="/client-demo">Клиент</Link>
      <Link href="/about">О проекте</Link>
    </nav></header>
    <main>{children}</main>
  </body></html>;
}
