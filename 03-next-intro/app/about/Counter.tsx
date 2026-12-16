'use client';
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return <section aria-label="Счётчик">
    <p aria-live="polite">Счёт: <strong>{count}</strong></p>
    <button onClick={() => setCount(n => n + 1)}>Увеличить</button>
    <button onClick={() => setCount(0)}>Сбросить</button>
  </section>;
}
