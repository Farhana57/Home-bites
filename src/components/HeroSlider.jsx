import { useEffect, useMemo, useState } from 'react';
import { FALLBACK_IMAGE, HERO_SLIDES } from '../data/catalog';
import { pick, tr } from '../data/i18n';
import { ArrowRight, ChevronLeft, ChevronRight, ClockIcon, ShieldIcon, SparkleIcon } from './Icons';

const TARGETS = {
  'hero-delivery': 'great-deals',
  'hero-winter': 'winter',
  'hero-unilever': 'unilever',
  'hero-bulk': 'buy-save',
  'hero-sylhet': 'great-deals',
};

const SLIDE_IMAGES = [
  '/images/banner-1.jpg',
  '/images/banner-2.jpg',
  '/images/banner-3.jpg',
  '/images/banner-4.jpg',
  '/images/banner-5.jpg',
];

// প্রতিটি স্লাইডের জন্য Red + Green ব্যালেন্সড মিক্স
const SLIDE_BG_MIX = [
  'bg-gradient-to-br from-red-950 via-emerald-950 to-brand-900',
  'bg-gradient-to-br from-emerald-950 via-rose-950 to-red-900',
  'bg-gradient-to-br from-brand-950 via-red-950 to-emerald-900',
  'bg-gradient-to-br from-red-900 via-brand-900 to-rose-950',
  'bg-gradient-to-br from-emerald-900 via-red-950 to-brand-950',
];

const EXTRA_FIFTH_SLIDE = {
  id: 'hero-sylhet',
  gradient: 'from-red-950 via-emerald-950 to-brand-900',
  glow: 'bg-rose-400/20',
  image: '/images/banner-5.jpg',
  eyebrow: { en: 'Sylhet Express', bn: 'সিলেট এক্সপ্রেস' },
  badge: { en: 'Fresh & Fast', bn: 'ফ্রেশ ও দ্রুত' },
  title: { en: 'Daily Bazar & Local Favorites', bn: 'ডেইলি বাজার ও সিলেটের পছন্দের খাবার' },
  text: {
    en: 'Order fresh groceries, snacks, and household essentials with fast doorstep delivery across Sylhet.',
    bn: 'তাজা গ্রোসারি, স্ন্যাকস ও নিত্যপ্রয়োজনীয় পণ্য অর্ডার করুন দ্রুত হোম ডেলিভারিতে।',
  },
  primary: { en: 'Shop Now', bn: 'এখনই কিনুন' },
  secondary: { en: 'All Categories', bn: 'সব ক্যাটাগরি' },
  stat: { value: '60m', unit: { en: 'Avg. delivery', bn: 'গড় ডেলিভারি' } },
};

export default function HeroSlider({ lang, onHighlight, onBrowse }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [brokenImages, setBrokenImages] = useState({});

  const slides = useMemo(() => {
    const baseList = Array.isArray(HERO_SLIDES) ? [...HERO_SLIDES] : [];
    while (baseList.length < 5) {
      baseList.push(EXTRA_FIFTH_SLIDE);
    }
    return baseList.slice(0, 5).map((slide, idx) => ({
      ...slide,
      resolvedImage: SLIDE_IMAGES[idx] || slide.image || FALLBACK_IMAGE,
      bgMixClass: SLIDE_BG_MIX[idx % SLIDE_BG_MIX.length],
    }));
  }, []);

  useEffect(() => {
    if (paused || slides.length === 0) return;
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  const go = (next) => setIndex((next + slides.length) % slides.length);

  return (
    <section className="mx-auto w-full max-w-[1440px] px-3 sm:px-5">
      <div
        className="relative overflow-hidden rounded-3xl shadow-card"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label="Home Bites highlights"
      >
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(.22,.8,.3,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, idx) => {
            const slideKey = `${slide.id}-${idx}`;
            const hasImageError = Boolean(brokenImages[slideKey]);
            const imgSrc = !hasImageError ? slide.resolvedImage : FALLBACK_IMAGE;

            return (
              <div
                key={slideKey}
                className={`relative min-w-full ${slide.bgMixClass} text-white`}
                aria-hidden={index !== idx}
              >
                {/* Red + Green soft ambient glows */}
                <div className="pointer-events-none absolute -left-16 -top-20 h-72 w-72 rounded-full bg-red-600/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
                <div className="pointer-events-none absolute right-6 top-8 h-52 w-52 rounded-full bg-rose-500/15 blur-3xl" />
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
                    backgroundSize: '22px 22px',
                  }}
                />

                <div className="relative grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[0.95fr_1.05fr] md:gap-8 md:p-10 lg:p-12">
                  {/* Copy */}
                  <div className="max-w-xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] backdrop-blur">
                        <SparkleIcon className="h-3 w-3 text-lime-300" />
                        {pick(lang, slide.eyebrow)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-950/50 px-2.5 py-1 text-[10.5px] font-semibold text-white/90 ring-1 ring-white/15 backdrop-blur">
                        <ShieldIcon className="h-3 w-3 text-rose-300" />
                        {pick(lang, slide.badge)}
                      </span>
                    </div>

                    <h1 className="mt-3 text-[26px] font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[42px]">
                      {pick(lang, slide.title)}
                    </h1>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-white/80 sm:text-sm">
                      {pick(lang, slide.text)}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => onHighlight?.(TARGETS[slide.id] || 'great-deals')}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[12.5px] font-extrabold text-brand-900 shadow-soft transition hover:bg-lime-50 active:scale-[.98]"
                      >
                        {pick(lang, slide.primary)}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onBrowse?.()}
                        className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-5 py-2.5 text-[12.5px] font-semibold text-white backdrop-blur transition hover:bg-white/15"
                      >
                        {pick(lang, slide.secondary)}
                      </button>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-white/75">
                      <span className="inline-flex items-center gap-1.5">
                        <ClockIcon className="h-3.5 w-3.5 text-lime-300" />
                        {tr(lang, 'deliveryLabel')}
                      </span>
                      <span className="hidden h-3 w-px bg-white/20 sm:block" />
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldIcon className="h-3.5 w-3.5 text-rose-300" />
                        {pick(lang, { en: 'Authorized Products', bn: 'অথরাইজড পণ্য' })}
                      </span>
                      <span className="hidden h-3 w-px bg-white/20 sm:block" />
                      <span className="font-extrabold text-white">
                        {slide.stat?.value}{' '}
                        <span className="font-medium text-white/65">
                          {pick(lang, slide.stat?.unit)}
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Large Banner Image with Red + Green framing */}
                  <div className="group relative h-[250px] w-full sm:h-[320px] md:h-[360px] lg:h-[395px]">
                    <div className="h-full w-full overflow-hidden rounded-2xl border border-rose-200/25 bg-gradient-to-tr from-red-950/60 via-black/20 to-emerald-950/60 shadow-2xl ring-1 ring-emerald-300/15 backdrop-blur-sm">
                      <img
                        src={imgSrc}
                        alt={pick(lang, slide.title)}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [slideKey]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-extrabold text-red-950 shadow-soft">
                      {pick(lang, { en: 'Sylhet · 8 zones', bn: 'সিলেট · ৮ এলাকা' })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur transition hover:bg-red-950/60 sm:grid"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur transition hover:bg-red-950/60 sm:grid"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        {/* 5 Slide Dots */}
        <div className="absolute bottom-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/25 px-2 py-1.5 backdrop-blur sm:left-auto sm:right-5 sm:translate-x-0">
          {slides.map((slide, i) => (
            <button
              key={`${slide.id}-dot-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={index === i}
              className={`h-1.5 rounded-full transition-all ${
                index === i ? 'w-6 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}