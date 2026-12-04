import { useState } from 'react';
import Logo from './Logo';
import {
  ChevronDown,
  ClockIcon,
  CloseIcon,
  GridIcon,
  PhoneIcon,
  PinIcon,
  StoreIcon,
} from './Icons';
import { CATEGORIES, HELPLINE, HIGHLIGHTS, OUTLETS, PRODUCTS } from '../data/catalog';
import { pick, tr } from '../data/i18n';

const countFor = (id) => PRODUCTS.filter((product) => product.cat === id).length;

export default function Sidebar({ open, onClose, lang, onHighlight, onCategory, activeFilter }) {
  const [expanded, setExpanded] = useState(null);

  const activeCategory =
    activeFilter?.type === 'category' ? activeFilter.categoryId : null;

  return (
    <div
      className={`fixed inset-0 z-[70] ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-brand-950/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panel */}
      <aside
        className={`absolute inset-y-0 left-0 flex w-[90%] max-w-[360px] flex-col bg-cream shadow-pop transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="dialog"
        aria-label={tr(lang, 'allDepartments')}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/5 bg-white px-4 py-3">
          <Logo className="h-9" />
          <button
            type="button"
            onClick={onClose}
            aria-label={tr(lang, 'close')}
            className="grid h-9 w-9 place-items-center rounded-full border border-black/10 text-ink/60 transition hover:border-brand-300 hover:text-brand-700"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
          {/* Highlights */}
          <div className="mb-5">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink/45">
                {tr(lang, 'highlights')}
              </h2>
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-brand-700 ring-1 ring-brand-100">
                {HIGHLIGHTS.length}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {HIGHLIGHTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onHighlight(item);
                    onClose();
                  }}
                  className={`group relative overflow-hidden rounded-xl bg-gradient-to-br ${item.gradient} p-2.5 text-left text-white shadow-soft transition active:scale-[.97] ${
                    activeFilter?.type === 'highlight' && activeFilter.id === item.id
                      ? 'ring-2 ring-brand-900 ring-offset-2'
                      : ''
                  }`}
                >
                  <span className="absolute -right-3 -top-3 text-[34px] opacity-25 transition group-hover:scale-110">
                    {item.emoji}
                  </span>
                  <span className="relative block text-[10px] font-extrabold uppercase tracking-wide opacity-80">
                    {item.emoji}
                  </span>
                  <span className="relative mt-4 block text-[11.5px] font-bold leading-tight">
                    {pick(lang, item.title)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Departments */}
          <div className="mb-5">
            <div className="mb-2 flex items-center gap-2">
              <GridIcon className="h-3.5 w-3.5 text-brand-600" />
              <h2 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink/45">
                {tr(lang, 'browseDepartments')}
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white">
              {CATEGORIES.map((category) => {
                const isOpen = expanded === category.id;
                const isActive = activeCategory === category.id;
                return (
                  <div key={category.id} className="border-b border-black/[0.04] last:border-0">
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : category.id)}
                      className={`flex w-full items-center gap-2.5 px-3 py-2 text-left transition hover:bg-brand-50/60 ${
                        isActive ? 'bg-brand-50' : ''
                      }`}
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cream text-[15px] ring-1 ring-black/5">
                        {category.emoji}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-[12.5px] font-semibold ${
                            isActive ? 'text-brand-800' : 'text-ink/80'
                          }`}
                        >
                          {pick(lang, category)}
                        </span>
                        <span className="block text-[10px] text-ink/40">
                          {countFor(category.id)} {tr(lang, 'products')}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 text-ink/35 transition ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="animate-fade-up bg-brand-50/40 px-3 pb-2.5 pt-1">
                        <div className="flex flex-wrap gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              onCategory(category.id, null);
                              onClose();
                            }}
                            className="rounded-full bg-white px-2 py-1 text-[10.5px] font-semibold text-brand-800 ring-1 ring-brand-200"
                          >
                            {tr(lang, 'all')}
                          </button>
                          {category.subs.map((sub) => (
                            <button
                              key={sub.en}
                              type="button"
                              onClick={() => {
                                onCategory(category.id, sub);
                                onClose();
                              }}
                              className="rounded-full bg-white px-2 py-1 text-[10.5px] font-medium text-ink/65 ring-1 ring-black/5 transition hover:text-brand-800 hover:ring-brand-300"
                            >
                              {pick(lang, sub)}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Outlets */}
          <div className="mb-4">
            <div className="mb-2 flex items-center gap-2">
              <StoreIcon className="h-3.5 w-3.5 text-brand-600" />
              <h2 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink/45">
                {tr(lang, 'outlets')}
              </h2>
            </div>
            <div className="space-y-1.5">
              {OUTLETS.map((outlet) => (
                <div
                  key={outlet.id}
                  className="flex items-start gap-2.5 rounded-xl border border-black/[0.05] bg-white p-2.5"
                >
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                    <PinIcon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold text-ink">{pick(lang, outlet.name)}</p>
                    <p className="text-[10.5px] leading-snug text-ink/50">
                      {pick(lang, outlet.address)}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-brand-700">
                      <ClockIcon className="h-2.5 w-2.5" />
                      {pick(lang, outlet.hours)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-1.5 px-1 text-[10px] text-ink/45">{tr(lang, 'outletHint')}</p>
          </div>

          {/* Help line */}
          <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800 via-brand-700 to-emerald-600 p-4 text-white shadow-soft">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-lime-200">
              <PhoneIcon className="h-3.5 w-3.5" />
              {tr(lang, 'helpline')}
            </div>
              <p className="mt-1.5 text-[21px] font-extrabold tracking-tight">{HELPLINE.phone}</p>
             <p className="text-[11px] text-white/70">{tr(lang, 'helpHours')}</p>
              <a
                href={`tel:${HELPLINE.phone}`}
                 className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-brand-800 transition hover:bg-lime-50"
             >
              <PhoneIcon className="h-3 w-3" />
              {tr(lang, 'callNow')}
            </a>
          </div>

          <p className="py-4 text-center text-[10px] text-ink/35">
            Home Bites · homebitesbd.com
          </p>
        </div>
      </aside>
    </div>
  );
}
