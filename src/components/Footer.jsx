import { useState } from 'react';
import Logo from './Logo';
import PaymentLogo from './PaymentLogo';
import {
  ArrowRight,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  PhoneIcon,
  PinIcon,
  WhatsappIcon,
} from './Icons';
import { CATEGORIES, HELPLINE, OUTLETS } from '../data/catalog';
import { pick, tr } from '../data/i18n';

const SHOP_IDS = ['rice', 'daal', 'oil', 'spices', 'vegetables', 'eggs', 'tea', 'home-cleaning'];

export default function Footer({ lang, onCategory, onOpenOrders, onHighlight }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (event) => {
    event.preventDefault();
    if (!email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="mt-10 bg-brand-950 text-white">
      {/* Top strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2 text-[12px] text-white/70">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-lime-400/15 text-lime-300">
              <ClockIcon className="h-4 w-4" />
            </span>
            {pick(lang, {
              en: 'Order before 8pm for same-day delivery across Sylhet.',
              bn: 'রাত ৮টার আগে অর্ডার করুন, একই দিনে সিলেটজুড়ে ডেলিভারি।',
            })}
          </div>
          <a
            href={`tel:${HELPLINE.phone}`}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[12px] font-bold text-white transition hover:bg-white/15"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-lime-300" />
            {tr(lang, 'helpTitle')} · {HELPLINE.phone}
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Logo light className="h-11" />
            <p className="mt-3 max-w-sm text-[12px] leading-relaxed text-white/55">
              {tr(lang, 'aboutBrand')}
            </p>

            <div className="mt-4 flex items-center gap-2">
              {[FacebookIcon, InstagramIcon, WhatsappIcon].map((Icon, index) => (
                <a
                  key={index}
                  href="#top"
                  aria-label="Home Bites social"
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-white/65 transition hover:border-lime-300/50 hover:bg-white/10 hover:text-lime-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <span className="ml-1 text-[10.5px] text-white/40">@homebitesbd</span>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-3">
              <p className="text-[11.5px] font-bold text-white">{tr(lang, 'newsletterTitle')}</p>
              <p className="mt-0.5 text-[10px] text-white/45">{tr(lang, 'newsletterHint')}</p>
              {subscribed ? (
                <p className="mt-2 rounded-lg bg-lime-400/15 px-2.5 py-2 text-[11px] font-semibold text-lime-300">
                  ✓ {tr(lang, 'subscribed')}
                </p>
              ) : (
                <form onSubmit={subscribe} className="mt-2 flex gap-1.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={tr(lang, 'emailPlaceholder')}
                    aria-label={tr(lang, 'emailPlaceholder')}
                    className="h-9 min-w-0 flex-1 rounded-full border border-white/15 bg-brand-950/60 px-3 text-[11px] text-white placeholder:text-white/35 focus:border-lime-300/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-lime-400 px-3 text-[11px] font-extrabold text-brand-950 transition hover:bg-lime-300"
                  >
                    {tr(lang, 'subscribe')}
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-lime-300">
              {tr(lang, 'quickLinks')}
            </h3>
            <ul className="mt-3 space-y-2">
              {SHOP_IDS.map((id) => {
                const category = CATEGORIES.find((item) => item.id === id);
                if (!category) return null;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => onCategory(id)}
                      className="text-[11.5px] text-white/60 transition hover:text-white"
                    >
                      {pick(lang, category)}
                    </button>
                  </li>
                );
              })}
              <li>
                <button
                  type="button"
                  onClick={() => onHighlight('great-deals')}
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-lime-300 transition hover:text-lime-200"
                >
                  {tr(lang, 'shopDeals')}
                  <ArrowRight className="h-3 w-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Customer service */}
          <div>
            <h3 className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-lime-300">
              {tr(lang, 'customerService')}
            </h3>
            <ul className="mt-3 space-y-2 text-[11.5px] text-white/60">
              {[
                ['faq', null],
                ['returns', null],
                ['trackOrder', onOpenOrders],
                ['privacy', null],
                ['terms', null],
              ].map(([key, handler]) => (
                <li key={key}>
                  <button
                    type="button"
                    onClick={handler || undefined}
                    className="text-left transition hover:text-white"
                  >
                    {tr(lang, key)}
                  </button>
                </li>
              ))}
              <li>
                <a href={`tel:${HELPLINE.phone}`} className="transition hover:text-white">
                  {tr(lang, 'helpHours')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-lime-300">
              {tr(lang, 'contactUs')}
            </h3>
            <div className="mt-3 space-y-2.5 text-[11.5px] text-white/60">
              <p className="flex items-start gap-2">
                <PinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime-300" />
                <span>
                  {tr(lang, 'outletAddress')}
                  <br />
                  <span className="text-white/35">{tr(lang, 'helpHours')}</span>
                </span>
              </p>
              <a
                href={`tel:${HELPLINE.phone}`}
                className="flex items-center gap-2 font-semibold text-white/85 transition hover:text-white"
              >
                <PhoneIcon className="h-3.5 w-3.5 text-lime-300" />
                {HELPLINE.phone}
              </a>
              <a
                href="mailto:hello@homebitesbd.com"
                className="block transition hover:text-white"
              >
                hello@homebitesbd.com
              </a>
            </div>

            <p className="mt-3 text-[10.5px] font-semibold uppercase tracking-wider text-white/40">
              {tr(lang, 'outlets')}
            </p>
            <ul className="mt-1.5 space-y-1">
              {OUTLETS.map((outlet) => (
                <li key={outlet.id} className="text-[11px] text-white/55">
                  {pick(lang, outlet.name)} — {pick(lang, outlet.address)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Payment + legal */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">
              {tr(lang, 'paymentBadges')}
            </span>
            {['bkash', 'nagad', 'rocket', 'cod'].map((brand) => (
              <PaymentLogo key={brand} brand={brand} className="h-7 w-auto" />
            ))}
          </div>

          <div className="flex flex-col gap-1 text-[10.5px] text-white/40 sm:items-end">
            <p>
              © {new Date().getFullYear()} Home Bites · homebitesbd.com · {tr(lang, 'rights')}
            </p>
            <p className="text-white/30">{tr(lang, 'madeIn')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}