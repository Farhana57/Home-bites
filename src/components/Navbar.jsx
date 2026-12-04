import { useState } from 'react';
import Logo from './Logo';
import {
  CartIcon,
  ChevronDown,
  ClockIcon,
  MenuIcon,
  PinIcon,
  SearchIcon,
  SparkleIcon,
  StoreIcon,
} from './Icons';
import { bdt, CATEGORIES, HELPLINE, TIME_SLOTS, ZONES } from '../data/catalog';
import { pick, tr } from '../data/i18n';

const EXTRA_NAV_LINKS = [
  { id: 'offers', en: 'Offers', bn: 'অফারসমূহ', isOffer: true },
  { id: 'products', en: 'Products', bn: 'পণ্যসমূহ' },
  { id: 'corporate', en: 'Corporate', bn: 'কর্পোরেট' },
  { id: 'distributor', en: 'Distributor', bn: 'ডিস্ট্রিবিউটর' },
  { id: 'franchisee', en: 'Franchisee', bn: 'ফ্র্যাঞ্চাইজি' },
  { id: 'outlets', en: 'Outlets', bn: 'আউটলেটসমূহ' },
  { id: 'impact-stories', en: 'Impact Stories', bn: 'ইমপ্যাক্ট স্টোরিজ' },
  { id: 'halal-investment', en: 'Halal Investment', bn: 'হালাল ইনভেস্টমেন্ট' },
  { id: 'blog', en: 'Blog', bn: 'ব্লগ' },
];

export default function Navbar({
  lang,
  setLang,
  search,
  setSearch,
  onSearch,
  onOpenSidebar,
  onHome,
  onOpenCart,
  onOpenOrders,
  onOpenPage,
  cartCount,
  subtotal,
  mode,
  setMode,
  area,
  setArea,
  slot,
  setSlot,
  onCategory,
  activeCategory,
  activePage,
}) {
  const [menu, setMenu] = useState(null);

  const close = () => setMenu(null);

  const chooseArea = (zone) => {
    setArea(zone);
    close();
  };

  const chooseSlot = (value) => {
    setSlot(value);
    close();
  };

  const chooseDept = (catId) => {
    if (typeof onOpenPage === 'function') onOpenPage(null);
    onCategory?.(catId);
    close();
    setTimeout(() => {
      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleExtraNav = (link) => {
    close();
    if (link.id === 'products') {
      if (typeof onOpenPage === 'function') onOpenPage(null);
      onCategory?.('all');
      return;
    }
    if (link.isOffer) {
      if (typeof onOpenPage === 'function') onOpenPage(null);
      onCategory?.('offers');
      return;
    }
    if (typeof onOpenPage === 'function') {
      onOpenPage(link.id);
    } else if (link.id === 'outlets') {
      onOpenOrders?.();
    } else {
      onCategory?.(link.id);
    }
  };

  const shortSlot = pick(lang, slot).replace('Today · ', '').replace('আজ · ', '');

  return (
    <>
      {/* Top utility strip: Red - Green - Red */}
      <div className="border-b border-white/15 bg-gradient-to-r from-red-800 via-green-700 to-red-800 text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-1.5 text-[10.5px] sm:px-5 sm:text-[11px]">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <SparkleIcon className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            <span className="truncate font-medium text-white/95">
              {tr(lang, 'tagline')}
            </span>
            <span className="hidden h-3 w-px bg-white/30 lg:block" />
            <span className="hidden items-center gap-1 text-white/85 lg:inline-flex">
              <PinIcon className="h-3 w-3 text-amber-200" />
              {pick(lang, { en: 'Zindabazar, Sylhet', bn: 'জিন্দাবাজার, সিলেট' })}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <a
              href={`tel:${HELPLINE.phone}`}
              className="hidden items-center gap-1 font-semibold text-amber-200 transition hover:text-white sm:inline-flex"
            >
              {tr(lang, 'helpline')}: {HELPLINE.phone}
            </a>
            <button
              type="button"
              onClick={onOpenOrders}
              className="whitespace-nowrap rounded-full px-2 py-0.5 font-semibold text-white/90 transition hover:bg-white/15 hover:text-white"
            >
              {tr(lang, 'trackOrder')}
            </button>
            <div className="flex items-center rounded-full bg-black/25 p-0.5 ring-1 ring-white/15">
              {['en', 'bn'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition ${
                    lang === code ? 'bg-white text-green-900 shadow-sm' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {code === 'en' ? 'EN' : 'বাংলা'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky main bar: Red - Green - Red mix */}
      <header className="sticky top-0 z-40 shadow-[0_8px_28px_-16px_rgba(127,29,29,0.55)]">
        <div className="bg-gradient-to-r from-red-700 via-green-700 to-red-700 text-white">
          <div className="mx-auto max-w-[1440px] px-3 sm:px-5">
            <div className="flex items-center gap-2 py-2 sm:gap-3 sm:py-2.5">
              <button
                type="button"
                onClick={() => {
                  close();
                  onOpenSidebar?.();
                }}
                aria-label={tr(lang, 'allDepartments')}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur transition hover:border-white/50 hover:bg-white/20 sm:h-10 sm:w-10"
              >
                <MenuIcon className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  close();
                  onHome?.();
                }}
                className="flex shrink-0 items-center rounded-xl bg-white/95 px-2 py-1 shadow-sm transition hover:bg-white sm:px-2.5"
                aria-label="Home Bites home"
              >
                <Logo className="h-7 w-auto sm:h-9" />
              </button>

              {/* Desktop delivery / pickup + area & slot dropdowns */}
              <div className="ml-1 hidden items-center gap-1.5 lg:flex">
                <div className="flex rounded-full bg-black/20 p-0.5 ring-1 ring-white/20">
                  {[
                    { id: 'delivery', label: tr(lang, 'delivery') },
                    { id: 'pickup', label: tr(lang, 'pickup') },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setMode(option.id)}
                      aria-pressed={mode === option.id}
                      className={`rounded-full px-2.5 py-1.5 text-[11px] font-bold transition ${
                        mode === option.id
                          ? 'bg-white text-green-800 shadow-sm'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {/* Area Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setMenu(menu === 'area' ? null : 'area')}
                    className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 text-left text-white backdrop-blur transition hover:border-white/40 hover:bg-white/20"
                  >
                    <PinIcon className="h-4 w-4 shrink-0 text-amber-300" />
                    <span className="min-w-0">
                      <span className="block text-[9.5px] font-medium uppercase leading-none tracking-wide text-white/75">
                        {tr(lang, mode === 'pickup' ? 'outlets' : 'deliverTo')}
                      </span>
                      <span className="flex items-center gap-0.5 text-[11.5px] font-bold leading-tight text-white">
                        <span className="max-w-[92px] truncate">{pick(lang, area)}</span>
                        <ChevronDown className="h-3 w-3 text-white/80" />
                      </span>
                    </span>
                  </button>

                  {menu === 'area' && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={close} />
                      <div className="absolute left-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-red-200/70 bg-white text-ink shadow-pop">
                        <div className="bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white">
                          {tr(lang, 'deliverTo')} · Sylhet
                        </div>
                        <div className="max-h-64 overflow-y-auto p-1.5">
                          {ZONES.map((zone) => (
                            <button
                              key={zone.id}
                              type="button"
                              onClick={() => chooseArea(zone)}
                              className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[12.5px] transition ${
                                zone.id === area.id
                                  ? 'bg-gradient-to-r from-red-50 via-green-50 to-red-50 font-bold text-green-800 ring-1 ring-green-200'
                                  : 'text-ink/80 hover:bg-red-50/70'
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <PinIcon
                                  className={`h-3.5 w-3.5 ${
                                    zone.id === area.id ? 'text-red-600' : 'text-green-600'
                                  }`}
                                />
                                {pick(lang, zone)}
                              </span>
                              {zone.id === area.id && (
                                <span className="h-2 w-2 rounded-full bg-red-600" />
                              )}
                            </button>
                          ))}
                        </div>
                        <p className="border-t border-black/5 bg-gradient-to-r from-red-50/70 via-green-50/70 to-red-50/70 px-3 py-2 text-[10.5px] font-medium text-ink/65">
                          {pick(lang, {
                            en: '60-minute delivery across all 8 Sylhet zones.',
                            bn: 'সিলেটের ৮টি এলাকায় ৬০ মিনিটে ডেলিভারি।',
                          })}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Time Slot Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setMenu(menu === 'slot' ? null : 'slot')}
                    className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 text-left text-white backdrop-blur transition hover:border-white/40 hover:bg-white/20"
                  >
                    <ClockIcon className="h-4 w-4 shrink-0 text-amber-300" />
                    <span className="min-w-0">
                      <span className="block text-[9.5px] font-medium uppercase leading-none tracking-wide text-white/75">
                        {tr(lang, 'timeSlot')}
                      </span>
                      <span className="flex items-center gap-0.5 text-[11.5px] font-bold leading-tight text-white">
                        <span className="max-w-[110px] truncate">{shortSlot}</span>
                        <ChevronDown className="h-3 w-3 text-white/80" />
                      </span>
                    </span>
                  </button>

                  {menu === 'slot' && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={close} />
                      <div className="absolute left-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-red-200/70 bg-white text-ink shadow-pop">
                        <div className="bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white">
                          {mode === 'pickup' ? tr(lang, 'pickup') : tr(lang, 'delivery')} ·{' '}
                          {tr(lang, 'timeSlot')}
                        </div>
                        <div className="p-1.5">
                          {TIME_SLOTS.map((option) => (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => chooseSlot(option)}
                              className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[12.5px] transition ${
                                option.id === slot.id
                                  ? 'bg-gradient-to-r from-red-50 via-green-50 to-red-50 font-bold text-green-800 ring-1 ring-green-200'
                                  : 'text-ink/80 hover:bg-red-50/70'
                              }`}
                            >
                              <span>{pick(lang, option)}</span>
                              {option.note && (
                                <span className="rounded-full bg-red-100 px-1.5 py-0.5 text-[9px] font-bold text-red-700">
                                  {pick(lang, option.note)}
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Desktop Search */}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  onSearch(search);
                }}
                className="relative ml-auto hidden min-w-0 flex-1 sm:block"
                role="search"
              >
                <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-green-800/60" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={tr(lang, 'searchPlaceholder')}
                  aria-label={tr(lang, 'search')}
                  className="h-11 w-full rounded-full border border-white/40 bg-white/95 pl-10 pr-24 text-[13px] font-medium text-ink placeholder:font-normal placeholder:text-ink/45 shadow-sm transition focus:border-white focus:bg-white focus:ring-4 focus:ring-amber-300/30"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 flex h-8 items-center gap-1 rounded-full bg-gradient-to-r from-red-600 via-green-700 to-red-600 px-3.5 text-[11.5px] font-bold text-white shadow-sm transition hover:brightness-110"
                >
                  <SearchIcon className="h-3.5 w-3.5" />
                  {tr(lang, 'search')}
                </button>
              </form>

              {/* Actions */}
              <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:ml-0 sm:gap-2">
                <button
                  type="button"
                  onClick={onOpenOrders}
                  className="hidden items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-2.5 text-[11.5px] font-semibold text-white backdrop-blur transition hover:border-white/50 hover:bg-white/20 sm:flex"
                >
                  <StoreIcon className="h-4 w-4 text-amber-200" />
                  {tr(lang, 'trackOrder')}
                </button>

                <button
                  type="button"
                  onClick={onOpenCart}
                  className="relative flex items-center gap-2 rounded-full border border-white/30 bg-white py-1.5 pl-2.5 pr-2.5 text-green-900 shadow-soft transition hover:bg-amber-50 active:scale-[.98] sm:py-2 sm:pl-3 sm:pr-4"
                  aria-label={`${tr(lang, 'cart')} · ${cartCount} ${tr(lang, 'items')}`}
                >
                  <span className="relative">
                    <CartIcon className="h-5 w-5 text-green-800" />
                    <span className="absolute -right-2 -top-2 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-red-600 px-1 text-[9.5px] font-extrabold text-white ring-2 ring-white">
                      {cartCount}
                    </span>
                  </span>
                  <span className="hidden flex-col text-left leading-tight sm:flex">
                    <span className="text-[9px] font-semibold uppercase tracking-wide text-red-700">
                      {tr(lang, 'cart')}
                    </span>
                    <span className="text-[11.5px] font-extrabold tabular-nums text-green-900">
                      {bdt(subtotal)}
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Mobile search + delivery row */}
            <div className="flex flex-col gap-2 pb-2.5 sm:hidden">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  onSearch(search);
                }}
                className="relative"
                role="search"
              >
                <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-green-800/60" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={tr(lang, 'searchPlaceholder')}
                  aria-label={tr(lang, 'search')}
                  className="h-9.5 w-full rounded-full border border-white/40 bg-white/95 pl-10 pr-20 text-[12px] font-medium text-ink placeholder:font-normal placeholder:text-ink/45 focus:border-white focus:bg-white focus:ring-4 focus:ring-amber-300/30"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 flex h-7.5 items-center rounded-full bg-gradient-to-r from-red-600 via-green-700 to-red-600 px-3 text-[11px] font-bold text-white"
                >
                  {tr(lang, 'search')}
                </button>
              </form>

              <div className="flex items-center gap-1.5">
                <div className="flex shrink-0 rounded-full bg-black/20 p-0.5 ring-1 ring-white/20">
                  {[
                    { id: 'delivery', label: tr(lang, 'delivery') },
                    { id: 'pickup', label: tr(lang, 'pickup') },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setMode(option.id)}
                      aria-pressed={mode === option.id}
                      className={`rounded-full px-2 py-1 text-[10px] font-bold transition ${
                        mode === option.id ? 'bg-white text-green-800 shadow-sm' : 'text-white/80'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {/* Mobile Area Dropdown */}
                <div className="relative min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => setMenu(menu === 'area' ? null : 'area')}
                    className="flex w-full items-center justify-between gap-1 rounded-full border border-white/25 bg-white/10 px-2.5 py-1.5 text-[10.5px] font-semibold text-white"
                  >
                    <span className="flex min-w-0 items-center gap-1">
                      <PinIcon className="h-3 w-3 shrink-0 text-amber-300" />
                      <span className="truncate">{pick(lang, area)}</span>
                    </span>
                    <ChevronDown className="h-3 w-3 shrink-0 text-white/80" />
                  </button>

                  {menu === 'area' && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={close} />
                      <div className="absolute left-0 top-full z-50 mt-2 w-60 max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border border-red-200/70 bg-white text-ink shadow-pop">
                        <div className="bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          {tr(lang, 'deliverTo')}
                        </div>
                        <div className="grid grid-cols-2 gap-1 p-2">
                          {ZONES.map((zone) => (
                            <button
                              key={zone.id}
                              type="button"
                              onClick={() => chooseArea(zone)}
                              className={`rounded-lg px-2 py-2 text-left text-[11.5px] ${
                                zone.id === area.id
                                  ? 'bg-gradient-to-r from-red-600 via-green-700 to-red-600 font-bold text-white'
                                  : 'text-ink/80 hover:bg-red-50'
                              }`}
                            >
                              {pick(lang, zone)}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Mobile Slot Dropdown */}
                <div className="relative min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => setMenu(menu === 'slot' ? null : 'slot')}
                    className="flex w-full items-center justify-between gap-1 rounded-full border border-white/25 bg-white/10 px-2.5 py-1.5 text-[10.5px] font-semibold text-white"
                  >
                    <span className="flex min-w-0 items-center gap-1">
                      <ClockIcon className="h-3 w-3 shrink-0 text-amber-300" />
                      <span className="truncate">{shortSlot}</span>
                    </span>
                    <ChevronDown className="h-3 w-3 shrink-0 text-white/80" />
                  </button>

                  {menu === 'slot' && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={close} />
                      <div className="absolute right-0 top-full z-50 mt-2 w-56 max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border border-red-200/70 bg-white text-ink shadow-pop">
                        <div className="bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          {tr(lang, 'timeSlot')}
                        </div>
                        <div className="p-2">
                          {TIME_SLOTS.map((option) => (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => chooseSlot(option)}
                              className={`w-full rounded-lg px-2 py-2 text-left text-[11.5px] ${
                                option.id === slot.id
                                  ? 'bg-gradient-to-r from-red-600 via-green-700 to-red-600 font-bold text-white'
                                  : 'text-ink/80 hover:bg-red-50'
                              }`}
                            >
                              {pick(lang, option)}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom nav strip with Red-Green-Red mix + All Departments Dropdown */}
        <div className="relative border-b border-red-200/60 bg-gradient-to-r from-red-50 via-green-50 to-red-50">
          <div className="mx-auto flex max-w-[1440px] items-center gap-3.5 overflow-x-auto px-3 py-2 no-scrollbar sm:gap-5 sm:px-5 sm:py-2.5 lg:gap-7">
            {/* All Departments Button */}
            <button
              type="button"
              onClick={() => setMenu(menu === 'departments' ? null : 'departments')}
              className="group relative inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-3 py-1.5 text-[12px] font-bold tracking-wide text-white shadow-sm transition hover:brightness-110 sm:gap-2 sm:px-3.5 sm:text-[13.5px]"
            >
              <MenuIcon className="h-3.5 w-3.5 text-amber-200 sm:h-4 sm:w-4" />
              <span>{tr(lang, 'allDepartments')}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-white/90 transition-transform duration-200 ${
                  menu === 'departments' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <nav
              aria-label="Primary navigation"
              className="flex shrink-0 items-center gap-3.5 sm:gap-5 lg:gap-6"
            >
              {EXTRA_NAV_LINKS.map((link) => {
                const isActive =
                  activePage === link.id ||
                  (link.isOffer && !activePage && activeCategory === 'offers') ||
                  (link.id === 'products' && !activePage && activeCategory === 'all');

                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleExtraNav(link)}
                    className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-semibold transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2.5px] after:rounded-full after:bg-gradient-to-r after:from-red-600 after:via-green-600 after:to-red-600 after:transition-all after:duration-200 sm:text-[14.5px] ${
                      isActive
                        ? 'font-bold text-red-700 after:w-full'
                        : 'text-ink/85 hover:text-green-800 after:w-0 hover:after:w-full'
                    }`}
                  >
                    {pick(lang, link)}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Dropdown placed outside overflow-x-auto so nothing gets clipped */}
          {menu === 'departments' && (
            <>
              <div className="fixed inset-0 z-30" onClick={close} />
              <div className="absolute left-3 top-full z-50 mt-1.5 w-72 max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border border-red-200/70 bg-white text-ink shadow-pop sm:left-5">
                <div className="flex items-center justify-between bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-3.5 py-2 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-wider">
                    {tr(lang, 'allDepartments')}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      onOpenSidebar?.();
                    }}
                    className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold hover:bg-white/30"
                  >
                    {pick(lang, { en: 'Full Menu', bn: 'সব দেখুন' })}
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto p-1.5">
                  {(CATEGORIES || []).map((cat) => {
                    const active = !activePage && activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => chooseDept(cat.id)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] transition ${
                          active
                            ? 'bg-gradient-to-r from-red-50 via-green-50 to-red-50 font-bold text-green-800 ring-1 ring-green-200'
                            : 'font-medium text-ink/80 hover:bg-red-50/70 hover:text-red-700'
                        }`}
                      >
                        <span>{pick(lang, cat.name || cat)}</span>
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            active ? 'bg-red-600' : 'bg-green-500/40'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </header>
    </>
  );
}