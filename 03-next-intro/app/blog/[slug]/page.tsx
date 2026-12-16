import { notFound } from 'next/navigation';

const articles: Record<string, { title: string; body: string }> = {
  'nextjs-vvedenie': { title: 'Введение в Next.js', body: 'Next.js добавляет к React маршрутизацию, серверный рендеринг и сборку страниц.' },
  'app-router': { title: 'Файловая маршрутизация', body: 'Папка задаёт сегмент URL, а page.tsx делает его доступным как страницу.' },
};

export function generateStaticParams() {
  return Object.keys(articles).map(slug => ({ slug }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.hasOwn(articles, slug)) notFound();
  const article = articles[slug];
  return <article><h1>{article.title}</h1><p>{article.body}</p></article>;
}
