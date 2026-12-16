'use client';

import { useEffect, useState, useTransition } from 'react';
import { greet } from '../actions';

export default function ClientDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isPending, startTransition] = useTransition();
  useEffect(() => { console.info('ClientDemo: компонент подключён в браузере'); }, []);

  return <section>
    <h1>Client Component</h1>
    <p aria-live="polite">Счётчик: {count}</p>
    <button type="button" onClick={() => setCount(c => c + 1)}>Увеличить</button>
    <button type="button" onClick={() => setCount(0)}>Сбросить</button>
    <h2>Server Function</h2>
    <form onSubmit={event => {
      event.preventDefault();
      startTransition(async () => {
        try {
          setMessage(await greet(name));
        } catch {
          setMessage('Не удалось получить ответ сервера. Попробуйте ещё раз.');
        }
      });
    }}>
      <label htmlFor="guest-name">Имя: </label>
      <input id="guest-name" value={name} onChange={event => setName(event.target.value)} maxLength={60} />
      <p><button disabled={isPending}>{isPending ? 'Ожидание…' : 'Поздороваться'}</button></p>
    </form>
    <p role="status">{message}</p>
  </section>;
}
