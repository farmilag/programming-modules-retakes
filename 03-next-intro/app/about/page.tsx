import Counter from './Counter';

async function getDetails(): Promise<{ title: string; description: string }> {
  return { title: 'О проекте', description: 'Эта страница — Server Component. Кнопки счётчика работают как Client Component.' };
}

export default async function AboutPage() {
  const details = await getDetails();
  return <><h1>{details.title}</h1><p>{details.description}</p><Counter /></>;
}
