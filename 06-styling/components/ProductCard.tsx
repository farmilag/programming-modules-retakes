import Image from 'next/image';
import type { Product } from '@/data/products';
import CartButton from './CartButton';

const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
});

export default function ProductCard({ image, title, description, price }: Product) {
  return <article className="flex h-full w-full flex-col rounded-[28px] bg-white p-4 shadow-sm">
    <div className="grid aspect-square place-items-center overflow-hidden rounded-2xl bg-[#e7edf1]">
      <Image src={image} alt={title} width={280} height={280} unoptimized
        className="h-full w-full object-contain p-4" />
    </div>
    <div className="flex flex-1 flex-col items-start px-1 pt-4">
      <h2 className="text-xl leading-tight font-bold text-slate-950">{title}</h2>
      <p className="mt-2 mb-4 text-sm leading-6 text-slate-600">{description}</p>
      <p className="mt-auto text-sm text-slate-900">{rubles.format(price)}</p>
      <CartButton title={title} />
    </div>
  </article>;
}
