'use client';
import { useEffect, useState } from 'react';

export default function Counter({ scope }: { scope: 'layout' | 'template' }) {
  const [count, setCount] = useState(0);
  useEffect(() => { console.info('Смонтирован ' + scope); }, [scope]);
  return <p><button type="button" onClick={() => setCount(n => n + 1)}>Увеличить {scope}</button>
    <output aria-label={'Счётчик ' + scope}>{count}</output></p>;
}
