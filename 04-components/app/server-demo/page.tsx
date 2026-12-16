export const dynamic = 'force-dynamic';

export default async function ServerDemo() {
  const time = new Date().toISOString();
  console.info('ServerDemo: время сформировано на сервере:', time);
  return <section>
    <h1>Server Component</h1>
    <p>Время формирования страницы на сервере: <time dateTime={time}>{time}</time></p>
  </section>;
}
