import Link from 'next/link';

export default function Home() {
  return <>
    <h1>Server и Client Components в Next.js</h1>
    <ul>
      <li><Link href="/server-demo">Время на сервере</Link></li>
      <li><Link href="/client-demo">Счётчик и серверное приветствие</Link></li>
      <li><Link href="/about">Статическая страница</Link></li>
      <li><Link href="/blog/nextjs-vvedenie">Введение в Next.js</Link></li>
      <li><Link href="/blog/react-osnovy">Основы React</Link></li>
      <li><Link href="/products/1">Товар №1</Link></li>
      <li><Link href="/products/2">Товар №2</Link></li>
    </ul>
  </>;
}
