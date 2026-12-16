import { notFound } from 'next/navigation';

const products: Record<string, string> = { '1': 'Блокнот', '2': 'Карандаш', '3': 'Линейка' };

export function generateStaticParams() {
  return Object.keys(products).map(id => ({ id }));
}

export default async function Product({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!Object.hasOwn(products, id)) notFound();
  return <article><h1>Товар №{id}</h1><p>{products[id]}</p></article>;
}
