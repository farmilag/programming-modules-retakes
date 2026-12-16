'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const links = [
  { href: '/', label: 'Главная' },
  { href: '/about', label: 'О нас' },
  { href: '/blog', label: 'Блог' },
];

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();
  return <nav aria-label="Главное меню">
    {links.map(({ href, label }) => {
      const current = pathname === href || (href !== '/' && pathname.startsWith(href + '/'));
      return <Link key={href} href={href} aria-current={current ? (pathname === href ? 'page' : 'location') : undefined}
        style={{ fontWeight: current ? 700 : 400, textDecoration: current ? 'underline' : 'none' }}>{label}</Link>;
    })}
    <button type="button" onClick={() => router.push('/blog/1')}>К первому посту</button>
  </nav>;
}
