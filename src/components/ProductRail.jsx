import { useRef } from 'react';
import ProductCard from './ProductCard';
import { ChevronLeft, ChevronRight } from './Icons';

export default function ProductRail({
  products,
  lang,
  layout = 'rail',
  getQty,
  onAdd,
  onInc,
  onDec,
}) {
  const scroller = useRef(null);

  const scroll = (direction) => {
    if (!scroller.current) return;
    scroller.current.scrollBy({ left: direction * 280, behavior: 'smooth' });
  };

  if (!products?.length) return null;

  const card = (product, compact) => (
    <ProductCard
      key={product.id}
      product={product}
      lang={lang}
      compact={compact}
      getQty={getQty}
      onAdd={onAdd}
      onInc={onInc}
      onDec={onDec}
    />
  );

  if (layout === 'grid') {
    return (
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {products.map((product) => card(product, true))}
      </div>
    );
  }

  return (
    <div className="relative">
      <div
        ref={scroller}
        className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-1 pb-1"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[46%] shrink-0 snap-start sm:w-[232px] lg:w-[19.2%] xl:w-[228px]"
          >
            {card(product)}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scroll(-1)}
        aria-label="Scroll left"
        className="absolute -left-3 top-[38%] z-10 hidden h-9 w-9 place-items-center rounded-full border border-black/5 bg-white text-ink shadow-card transition hover:bg-brand-700 hover:text-white lg:grid"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => scroll(1)}
        aria-label="Scroll right"
        className="absolute -right-3 top-[38%] z-10 hidden h-9 w-9 place-items-center rounded-full border border-black/5 bg-white text-ink shadow-card transition hover:bg-brand-700 hover:text-white lg:grid"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
