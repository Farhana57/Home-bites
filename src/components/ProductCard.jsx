import { useEffect, useState } from 'react';
import { CATEGORY_BY_ID, FALLBACK_IMAGE, bdt, discountOf } from '../data/catalog';
import { pick, tr } from '../data/i18n';
import { BagIcon, ClockIcon, HeartIcon, MinusIcon, PlusIcon, StarIcon } from './Icons';

const TINTS = {
  green: 'from-emerald-50 via-green-50 to-lime-100',
  amber: 'from-amber-50 via-yellow-50 to-orange-100',
  orange: 'from-orange-50 via-amber-50 to-orange-100',
  stone: 'from-stone-50 via-orange-50 to-stone-100',
  emerald: 'from-emerald-50 via-teal-50 to-emerald-100',
  rose: 'from-rose-50 via-pink-50 to-rose-100',
  sky: 'from-sky-50 via-cyan-50 to-sky-100',
  pink: 'from-pink-50 via-rose-50 to-fuchsia-100',
  yellow: 'from-yellow-50 via-amber-50 to-yellow-100',
  red: 'from-red-50 via-orange-50 to-red-100',
  blue: 'from-blue-50 via-sky-50 to-blue-100',
  violet: 'from-violet-50 via-purple-50 to-violet-100',
  teal: 'from-teal-50 via-emerald-50 to-teal-100',
  cyan: 'from-cyan-50 via-sky-50 to-cyan-100',
};

export default function ProductCard({
  product,
  lang,
  getQty,
  onAdd,
  onInc,
  onDec,
}) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [liked, setLiked] = useState(false);

  const candidates = [
    product.image,
    `/images/products/${product.id}.webp`,
    `/images/products/${product.id}.jpg`,
    `/images/products/${product.id}.png`,
    FALLBACK_IMAGE,
  ].filter(Boolean);

  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    setImgIndex(0);
  }, [product.id, product.image]);

  const variant = product.variants[variantIndex] || product.variants[0];
  const qty = getQty(product.id, variant.label);
  const off = discountOf(variant.price, variant.oldPrice);
  const tint = TINTS[CATEGORY_BY_ID[product.cat]?.tint] || TINTS.green;
  const tag = product.tags?.[0];

  const saved = variant.oldPrice ? variant.oldPrice - variant.price : 0;
  const title = pick(lang, product.name);
  const activeImageSrc = candidates[imgIndex] || FALLBACK_IMAGE;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
      {/* Media */}
      <div className={`relative overflow-hidden bg-gradient-to-br ${tint}`}>
        <div className="relative aspect-[5/4] w-full p-2">
          <span className="pointer-events-none absolute -right-6 -top-8 h-24 w-24 rounded-full bg-white/40 blur-xl" />
          <span className="pointer-events-none absolute -bottom-8 -left-6 h-20 w-20 rounded-full bg-white/30 blur-xl" />

          <div className="relative h-full w-full overflow-hidden rounded-xl bg-white/70 ring-1 ring-black/[0.05]">
            <img
              src={activeImageSrc}
              alt={title}
              loading="lazy"
              onError={() => {
                setImgIndex((prev) =>
                  prev + 1 < candidates.length ? prev + 1 : prev
                );
              }}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          </div>

          {/* Deal / discount badge */}
          <div className="absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
            {product.deal ? (
              <span className="rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-sm">
                {product.deal}
              </span>
            ) : off > 0 ? (
              <span className="rounded-lg bg-gradient-to-r from-accent-600 to-accent-400 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-sm">
                {off}% {tr(lang, 'off')}
              </span>
            ) : null}

            {tag && (
              <span
                className={`rounded-md px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide shadow-sm ${
                  tag === 'most-picked'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-brand-700 text-white'
                }`}
              >
                {tr(lang, tag === 'most-picked' ? 'mostPicked' : 'topSeller')}
              </span>
            )}
          </div>

          {/* Wishlist */}
          <button
            type="button"
            onClick={() => setLiked((v) => !v)}
            aria-label={tr(lang, 'wishlist')}
            aria-pressed={liked}
            className={`absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/85 backdrop-blur transition hover:bg-white ${
              liked ? 'text-rose-500' : 'text-ink/40 hover:text-rose-500'
            }`}
          >
            <HeartIcon filled={liked} className="h-4 w-4" />
          </button>

          {/* Delivery chip */}
          <span className="absolute bottom-2 left-2.5 inline-flex items-center gap-1 rounded-md bg-white/85 px-1.5 py-1 text-[9.5px] font-semibold text-brand-800 backdrop-blur">
            <ClockIcon className="h-3 w-3" />
            {pick(lang, { en: 'Delivery 1-2 hours', bn: 'ডেলিভারি ১-২ ঘণ্টা' })}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-bold uppercase tracking-wider text-brand-700/80">
            {product.brand}
          </span>
          <span className="inline-flex shrink-0 items-center gap-0.5 text-[10px] font-semibold text-ink/50">
            <StarIcon className="h-3 w-3 text-amber-400" />
            {product.rating}
            <span className="text-ink/30">({product.reviews})</span>
          </span>
        </div>

        <h3
          className="line-clamp-2 min-h-[36px] text-[13px] font-semibold leading-[1.35] text-ink"
          title={title}
        >
          {title}
        </h3>

        {/* Variants */}
        <div className="flex flex-wrap gap-1">
          {product.variants.map((option, index) => (
            <button
              key={option.label}
              type="button"
              onClick={() => setVariantIndex(index)}
              className={`rounded-md border px-1.5 py-1 text-[10px] font-semibold transition ${
                index === variantIndex
                  ? 'border-brand-600 bg-brand-50 text-brand-800'
                  : 'border-black/10 bg-white text-ink/55 hover:border-brand-300'
              }`}
              aria-pressed={index === variantIndex}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="mt-auto">
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            <span className="text-[15px] font-extrabold text-ink">{bdt(variant.price)}</span>
            {variant.oldPrice && (
              <span className="text-[11px] font-medium text-ink/40 line-through">
                {bdt(variant.oldPrice)}
              </span>
            )}
            {saved > 0 && (
              <span className="text-[10px] font-bold text-emerald-600">
                {tr(lang, 'save')} {bdt(saved)}
              </span>
            )}
          </div>

          {product.minQty && (
            <p className="mt-0.5 text-[10px] font-medium text-accent-600">
              {tr(lang, 'minQty')} {product.minQty} {tr(lang, 'items')}
            </p>
          )}

          <div className="mt-2">
            {qty > 0 ? (
              <div className="flex items-center justify-between rounded-full border border-red-200/80 bg-gradient-to-r from-red-50 via-green-50 to-red-50 p-1">
                <button
                  type="button"
                  onClick={() => onDec(product.id, variant.label)}
                  className="grid h-7 w-7 place-items-center rounded-full bg-white text-red-700 shadow-sm transition hover:bg-red-600 hover:text-white"
                  aria-label={`Remove one ${title}`}
                >
                  <MinusIcon className="h-3.5 w-3.5" />
                </button>
                <span className="text-xs font-extrabold text-green-900">
                  {qty}{' '}
                  <span className="font-semibold text-red-700">
                    {pick(lang, { en: 'in bag', bn: 'ব্যাগে' })}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => onInc(product.id, variant.label)}
                  className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-r from-red-600 via-green-700 to-red-600 text-white shadow-sm transition hover:brightness-110"
                  aria-label={`Add one ${title}`}
                >
                  <PlusIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onAdd(product, variant)}
                className="flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 py-2 text-[11.5px] font-bold text-white shadow-sm transition hover:brightness-110 active:scale-[.98]"
              >
                <BagIcon className="h-3.5 w-3.5" />
                {tr(lang, 'addToBag')}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}