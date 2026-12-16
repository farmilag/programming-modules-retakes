'use client';
import { useState } from 'react';

export default function CartButton({ title }: { title: string }) {
  const [added, setAdded] = useState(false);
  return <button type="button" aria-label={`В корзину: ${title}`} aria-pressed={added}
    onClick={() => setAdded(value => !value)}
    className="mt-4 cursor-pointer rounded-full bg-[#162b4c] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors duration-200 hover:bg-[#28466f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800">
    {added ? 'в корзине' : 'в корзину'}
  </button>;
}
