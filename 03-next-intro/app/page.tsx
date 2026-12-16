import Link from 'next/link';

export default function Home() {
  return <>
    <h1>Первое приложение на Next.js</h1>
    <p>Примеры файловой маршрутизации, серверной страницы и клиентского счётчика.</p>
    <ul>
      <li><Link href="/about">Как устроено приложение</Link></li>
      <li><Link href="/blog/nextjs-vvedenie">Введение в Next.js</Link></li>
      <li><Link href="/blog/app-router">Файловая маршрутизация</Link></li>
      <li><Link href="/api/hello">Ответ API</Link></li>
    </ul>
  </>;
}
