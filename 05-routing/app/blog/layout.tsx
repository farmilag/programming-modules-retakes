import Link from 'next/link';
import type { ReactNode } from 'react';
import Counter from './Counter';

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <section aria-label="Раздел Блог"><h2>Раздел «Блог»</h2><Link href="/blog">К списку публикаций</Link>
    <Counter scope="layout" />{children}</section>;
}
