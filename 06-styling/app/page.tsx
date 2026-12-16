import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f2f4f4] text-[#162b4c]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-7 lg:px-11 lg:py-14">
        <header className="mb-7 text-center sm:mb-9">
          <p className="text-[11px] font-semibold tracking-[.25em] uppercase text-slate-600">Глина и форма</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Коллекция керамики</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Посуда и предметы для дома</p>
        </header>
        <section id="collection" aria-label="Товары" className="grid scroll-mt-4 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map(product => <ProductCard key={product.id} {...product} />)}
        </section>
        <div className="mt-10 flex justify-center">
          <a href="#collection" className="w-full rounded-full bg-[#162b4c] px-10 py-3.5 text-center text-xs font-semibold tracking-wider text-white uppercase transition-colors duration-200 hover:bg-[#28466f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 sm:w-auto">Смотреть всю коллекцию</a>
        </div>
      </div>
    </main>
  );
}
