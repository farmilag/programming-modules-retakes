import { notFound } from 'next/navigation';

const articles = {
  'nextjs-vvedenie': 'Next.js добавляет к React маршрутизацию по файлам и серверный рендеринг.',
  'react-osnovy': 'React разбивает интерфейс на компоненты. Состояние позволяет менять интерфейс в ответ на события.',
};

export function generateStaticParams() {
  return Object.keys(articles).map(slug => ({ slug }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.hasOwn(articles, slug)) notFound();
  return <article><h1>Статья: {slug}</h1><p>{articles[slug as keyof typeof articles]}</p></article>;
}
