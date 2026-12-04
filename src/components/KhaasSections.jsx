import { useEffect, useState } from 'react';
import { FALLBACK_IMAGE, KHAAS_CATEGORIES, OUTLETS, SITE_PAGES } from '../data/catalog';
import { pick } from '../data/i18n';

function SmoothImage({ src, fallbackSrcs = [], alt, className = '', imgClassName = '' }) {
  const candidates = [src, ...fallbackSrcs, FALLBACK_IMAGE].filter(Boolean);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [src]);

  const activeSrc = candidates[idx] || FALLBACK_IMAGE;

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={activeSrc}
        alt={alt}
        loading="lazy"
        onError={() => {
          setIdx((prev) => (prev + 1 < candidates.length ? prev + 1 : prev));
        }}
        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${imgClassName}`}
      />
    </div>
  );
}

export default function KhaasSections({ lang = 'bn', onSelectCategory }) {
  const [activePageId, setActivePageId] = useState('offers');

  const selectedPage =
    SITE_PAGES.find((page) => page.id === activePageId) || SITE_PAGES[0];

  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-3 sm:px-5">
      <style>{`
        @keyframes slideCardIn {
          from {
            opacity: 0;
            transform: translateX(18px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-card {
          animation: slideCardIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Shop By Category */}
      <section
        id="shop-by-category"
        className="rounded-3xl border border-black/[0.06] bg-white p-4 shadow-soft sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-brand-950 sm:text-xl">
              {lang === 'bn' ? 'ক্যাটাগরি অনুযায়ী কেনাকাটা' : 'Shop By Category'}
            </h2>
            <p className="text-xs text-ink/60 sm:text-sm">
              {lang === 'bn'
                ? 'চাল, ডাল, তেল, মসলা, মধু, শুঁটকি, বাদাম-খেজুর ও সিজনাল কালেকশন'
                : 'Rice & pulses, oil, spices, honey, dry fish, nuts & dates, and seasonal picks'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 sm:gap-3">
          {KHAAS_CATEGORIES.map((cat) => {
            const label = pick(lang, cat);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory?.(cat.id)}
                className="group flex flex-col items-center justify-between rounded-2xl border border-brand-100/80 bg-cream/60 p-2.5 text-center transition duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-50 hover:shadow-soft"
              >
                <SmoothImage
                  src={cat.image}
                  fallbackSrcs={[
                    `/images/categories/${cat.id}.webp`,
                    `/images/categories/${cat.id}.jpg`,
                    `/images/categories/${cat.id}.png`,
                  ]}
                  alt={label}
                  className="mb-2 aspect-[4/3] w-full rounded-xl bg-white ring-1 ring-black/[0.05]"
                />
                <span className="line-clamp-2 text-xs font-bold leading-snug text-brand-950">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Pages & Business Sections - 9 Cards */}
      <section
        id="explore-pages"
        className="rounded-3xl border border-black/[0.06] bg-white p-4 shadow-soft sm:p-6"
      >
        <div className="mb-5">
          <h2 className="text-lg font-extrabold text-brand-950 sm:text-xl">
            {lang === 'bn' ? 'অফার, বিজনেস ও বিশেষ সেকশন' : 'Offers, Business & Stories'}
          </h2>
          <p className="text-xs text-ink/60 sm:text-sm">
            {lang === 'bn'
              ? 'Offers, Corporate, Distributor, Franchisee, Outlets, Impact Stories, Halal Investment ও Blog'
              : 'Explore Offers, Corporate, Distributor, Franchisee, Outlets, Impact Stories, Halal Investment & Blog'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {SITE_PAGES.slice(0, 9).map((page, index) => {
            const isSelected = page.id === selectedPage.id;
            const titleText = pick(lang, page.title);
            const badgeText = pick(lang, page.badge);
            const summaryText = pick(lang, page.summary);

            return (
              <button
                key={page.id}
                type="button"
                onClick={() => setActivePageId(page.id)}
                style={{ animationDelay: `${index * 55}ms` }}
                className={`animate-slide-card group flex flex-col justify-between overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-card ${
                  isSelected
                    ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-500/30'
                    : 'border-brand-100/90 bg-cream/50 hover:border-brand-300 hover:bg-white'
                }`}
              >
                <div className="w-full p-2.5 pb-0">
                  <SmoothImage
                    src={page.image}
                    fallbackSrcs={[
                      `/images/pages/${page.id}.webp`,
                      `/images/pages/${page.id}.jpg`,
                      `/images/pages/${page.id}.png`,
                    ]}
                    alt={titleText}
                    className="aspect-[16/10] w-full rounded-xl bg-white ring-1 ring-black/[0.06]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-3">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full bg-brand-800/90 px-2 py-0.5 text-[10px] font-bold text-white transition-transform duration-300 group-hover:translate-x-0.5">
                        {badgeText}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-brand-950 transition-colors group-hover:text-brand-800">
                      {titleText}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink/70">
                      {summaryText}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Card Details */}
        <div className="mt-5 rounded-2xl border border-brand-100 bg-brand-50/50 p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-brand-800 px-2.5 py-0.5 text-[11px] font-bold text-white">
              {pick(lang, selectedPage.badge)}
            </span>
            <h3 className="text-base font-extrabold text-brand-950 sm:text-lg">
              {pick(lang, selectedPage.title)}
            </h3>
          </div>
          <p className="mt-2 text-sm text-ink/75">{pick(lang, selectedPage.summary)}</p>

          {selectedPage.id === 'outlets' && (
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {OUTLETS.map((outlet) => (
                <div
                  key={outlet.id}
                  className="rounded-2xl border border-black/[0.06] bg-white p-3.5"
                >
                  <p className="text-sm font-bold text-brand-950">
                    {pick(lang, outlet.name)}
                  </p>
                  <p className="mt-1 text-xs text-ink/65">
                    {pick(lang, outlet.address)}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-brand-700">
                    {pick(lang, outlet.hours)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}