import { useState } from 'react';
import { HELPLINE } from '../data/catalog';
import { pick } from '../data/i18n';

const HERO_POINTS = [
  {
    en: 'Custom Packaging — Tailored solutions to meet your business needs.',
    bn: 'কাস্টম প্যাকেজিং — আপনার প্রতিষ্ঠানের প্রয়োজন অনুযায়ী বিশেষ প্যাকেজিং সুবিধা।',
  },
  {
    en: 'Uncompromised Quality — Strict quality control for purity and freshness.',
    bn: 'আপসহীন মান — বিশুদ্ধতা ও সতেজতার জন্য কড়া মান নিয়ন্ত্রণ।',
  },
  {
    en: 'In-House Delivery — Seamless logistics ensuring reliability.',
    bn: 'নিজস্ব ডেলিভারি — নির্ভরযোগ্য ও সুশৃঙ্খল সরবরাহ ব্যবস্থা।',
  },
  {
    en: 'On-Time Delivery — Commitment to punctuality for every order.',
    bn: 'সময়মতো ডেলিভারি — প্রতিটি অর্ডারে নির্ধারিত সময়ে পৌঁছানোর অঙ্গীকার।',
  },
  {
    en: 'Scalable Supply — Supporting businesses of all sizes.',
    bn: 'স্কেলেবল সাপ্লাই — ছোট-বড় সব ধরনের প্রতিষ্ঠানের চাহিদা পূরণে সক্ষম।',
  },
];

const GIFT_CARDS = [
  {
    id: 'stakeholders',
    title: { en: 'Gift for Stakeholders', bn: 'স্টেকহোল্ডারদের জন্য গিফট' },
    desc: {
      en: 'Thoughtful festive and appreciation hampers crafted for board members and partners.',
      bn: 'পার্টনার ও শুভানুধ্যায়ীদের জন্য বিশেষ উৎসব ও সম্মাননা গিফট হ্যাম্পার।',
    },
    badge: { en: 'Executive Pack', bn: 'এক্সিকিউটিভ প্যাক' },
  },
  {
    id: 'dealers',
    title: { en: 'Gift for Dealers', bn: 'ডিলারদের জন্য গিফট' },
    desc: {
      en: 'Rewarding bulk and seasonal gift boxes to strengthen dealer relationships.',
      bn: 'ডিলার ও পরিবেশকদের সাথে সম্পর্ক আরও দৃঢ় করতে বিশেষ গিফট বক্স।',
    },
    badge: { en: 'Partner Reward', bn: 'পার্টনার রিওয়ার্ড' },
  },
  {
    id: 'clients',
    title: { en: 'Gift for Clients', bn: 'ক্লায়েন্টদের জন্য গিফট' },
    desc: {
      en: 'Branded gift boxes with pure foods and custom notes to delight valued clients.',
      bn: 'প্রিয় ক্লায়েন্টদের খুশি করতে মানসম্মত খাদ্যপণ্য ও কাস্টম মেসেজসহ গিফট বক্স।',
    },
    badge: { en: 'Client Delight', bn: 'ক্লায়েন্ট গিফট' },
  },
];

const CORPORATE_FEATURES = [
  {
    title: { en: 'Customized Corporate Rate', bn: 'কাস্টমাইজড কর্পোরেট রেট' },
    desc: {
      en: 'Take advantage of competitive prices when purchasing in bulk for your organization.',
      bn: 'প্রতিষ্ঠানের জন্য বাল্ক বা নিয়মিত অর্ডারে বিশেষ ও সাশ্রয়ী কর্পোরেট মূল্য সুবিধা।',
    },
  },
  {
    title: { en: 'Safe and Fresh Products', bn: 'নিরাপদ ও তাজা পণ্য' },
    desc: {
      en: 'Carefully sourced fresh groceries and staples checked for hygiene and purity.',
      bn: 'স্বাস্থ্যসম্মত ও বিশুদ্ধতা যাচাইকৃত তাজা গ্রোসারি ও নিত্যপ্রয়োজনীয় পণ্য।',
    },
  },
  {
    title: { en: 'Customized Packaging', bn: 'কাস্টমাইজড প্যাকেজিং' },
    desc: {
      en: 'Tailored gift boxes and packaging styles designed around your occasion and budget.',
      bn: 'আপনার অনুষ্ঠান ও বাজেট অনুযায়ী কাস্টমাইজড গিফট বক্স ও প্যাকেজিং ডিজাইন।',
    },
  },
  {
    title: { en: 'Timely In-House Delivery', bn: 'সময়মতো নিজস্ব ডেলিভারি' },
    desc: {
      en: 'Scheduled deliveries to your office or designated venue at your preferred time.',
      bn: 'আপনার নির্ধারিত সময়ে অফিস বা নির্দিষ্ট লোকেশনে ডেলিভারি নিশ্চিত করা হয়।',
    },
  },
  {
    title: { en: 'Halal & Pure Sourcing', bn: 'হালাল ও বিশুদ্ধ সোর্সিং' },
    desc: {
      en: 'Dependable everyday essentials prepared with care for offices and families.',
      bn: 'অফিস ও পরিবারের জন্য বিশ্বস্ত ও মানসম্মত খাদ্যপণ্যের নিশ্চয়তা।',
    },
  },
  {
    title: { en: 'Dedicated Account Support', bn: 'ডেডিকেটেড সাপোর্ট' },
    desc: {
      en: 'Direct coordination from quote to handover for smooth corporate fulfillment.',
      bn: 'কোটেশন থেকে শুরু করে পণ্য হ্যান্ডওভার পর্যন্ত সার্বক্ষণিক সহযোগিতা।',
    },
  },
];

const CORPORATE_CLIENTS = [
  { en: 'Sylhet Trade House', bn: 'সিলেট ট্রেড হাউস' },
  { en: 'Surma Valley Group', bn: 'সুরমা ভ্যালি গ্রুপ' },
  { en: 'Barak Agro & Foods', bn: 'বরাক এগ্রো অ্যান্ড ফুডস' },
  { en: 'Zindabazar Mart Ltd.', bn: 'জিন্দাবাজার মার্ট লি.' },
  { en: 'Shahjalal Healthcare', bn: 'শাহজালাল হেলথকেয়ার' },
  { en: 'Tea Garden Holdings', bn: 'টি গার্ডেন হোল্ডিংস' },
  { en: 'North East Logistics', bn: 'নর্থ ইস্ট লজিস্টিকস' },
  { en: 'Green Valley Edu', bn: 'গ্রিন ভ্যালি এডু' },
];

const HANDOVERS = [
  {
    title: { en: 'Festive Corporate Gift Box Handover', bn: 'উৎসবের কর্পোরেট গিফট বক্স হ্যান্ডওভার' },
    detail: {
      en: 'Assorted dry fruits, honey, tea, and custom greeting cards delivered on schedule.',
      bn: 'বাদাম, মধু, চা ও কাস্টম কার্ডসহ সাজানো গিফট প্যাক নির্ধারিত সময়ে হস্তান্তর।',
    },
  },
  {
    title: { en: 'Monthly Office Pantry Supply', bn: 'মাসিক অফিস প্যান্ট্রি সাপ্লাই' },
    detail: {
      en: 'Regular replenishment of tea, snacks, water, and kitchen staples for corporate teams.',
      bn: 'অফিস টিমের জন্য চা, স্ন্যাক্স ও নিত্যপ্রয়োজনীয় পণ্যের নিয়মিত সরবরাহ।',
    },
  },
];

export default function CorporatePage({ lang, onBackHome }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    organization: '',
    giftType: 'Corporate General',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleGiftRequest = (giftTitle) => {
    setForm((prev) => ({
      ...prev,
      giftType: giftTitle,
      message:
        prev.message ||
        pick(lang, {
          en: `Interested in ${giftTitle} package.`,
          bn: `${giftTitle} প্যাকেজ সম্পর্কে জানতে চাই।`,
        }),
    }));
    setSubmitted(false);
    document
      .getElementById('corporate-inquiry-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-[1440px] space-y-10 px-3 py-6 sm:px-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-3 py-1 text-[11px] font-bold text-white">
            {pick(lang, { en: 'Corporate Solutions', bn: 'কর্পোরেট সল্যুশনস' })}
          </span>
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="rounded-full border border-black/15 bg-white px-4 py-1.5 text-xs font-extrabold text-red-700 shadow-soft transition hover:bg-red-50"
        >
          {pick(lang, { en: '← Back to Home', bn: '← হোমে ফিরুন' })}
        </button>
      </div>

      {/* Hero Banner with Image + Left Gradient Overlay + Right Side Inquiry Form */}
      <div
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(11, 59, 36, 0.94) 0%, rgba(11, 59, 36, 0.72) 52%, rgba(11, 59, 36, 0.25) 100%), url('/images/banners/banner-corporate.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
        }}
        className="grid gap-6 rounded-3xl p-5 text-white shadow-md lg:grid-cols-12 sm:p-8"
      >
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <h1 className="text-2xl font-extrabold leading-tight sm:text-4xl">
              {pick(lang, {
                en: 'Premium Food Solutions for Businesses',
                bn: 'ব্যবসায়িক প্রতিষ্ঠানের জন্য প্রিমিয়াম ফুড সল্যুশন',
              })}
            </h1>
            <p className="mt-2 text-sm font-semibold text-amber-200 sm:text-base">
              {pick(lang, {
                en: 'Safe, Fresh & High-Quality Products for Your Growth',
                bn: 'আপনার প্রতিষ্ঠানের প্রবৃদ্ধির জন্য নিরাপদ, তাজা ও মানসম্মত পণ্য',
              })}
            </p>

            <ul className="mt-5 space-y-2.5 text-xs sm:text-sm">
              {HERO_POINTS.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-white/95">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-[11px] font-extrabold text-amber-200">
                    ✓
                  </span>
                  <span>{pick(lang, point)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 pt-2">
            <a
              href="#corporate-cta"
              className="rounded-full bg-white px-5 py-2 text-xs font-extrabold text-green-900 shadow-sm transition hover:bg-amber-50 sm:text-sm"
            >
              {pick(lang, { en: 'Get Corporate Quote', bn: 'কর্পোরেট কোটেশন নিন' })}
            </a>
            <a
              href={`tel:${HELPLINE.phone}`}
              className="rounded-full border border-white/30 bg-black/20 px-5 py-2 text-xs font-bold text-white transition hover:bg-black/35 sm:text-sm"
            >
              {pick(lang, { en: 'Call', bn: 'কল করুন' })}: {HELPLINE.phone}
            </a>
          </div>
        </div>

        {/* Inquiry Form Card */}
        <div
          id="corporate-inquiry-form"
          className="rounded-2xl bg-white p-5 text-ink shadow-pop lg:col-span-5"
        >
          <h2 className="text-base font-extrabold text-ink sm:text-lg">
            {pick(lang, {
              en: 'Corporate & Gift Inquiry',
              bn: 'কর্পোরেট ও গিফট অনুসন্ধান',
            })}
          </h2>
          <p className="mt-0.5 text-xs text-ink/60">
            {pick(lang, {
              en: 'Share your requirement and our team will reach out.',
              bn: 'আপনার প্রয়োজন জানিয়ে ফর্মটি পূরণ করুন।',
            })}
          </p>

          {submitted ? (
            <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-center">
              <p className="text-sm font-extrabold text-green-800">
                {pick(lang, {
                  en: 'Thank you! Your corporate request has been received.',
                  bn: 'ধন্যবাদ! আপনার কর্পোরেট রিকোয়েস্টটি গ্রহণ করা হয়েছে।',
                })}
              </p>
              <p className="mt-1 text-xs text-ink/70">
                {pick(lang, {
                  en: `Topic: ${form.giftType}. We will contact ${form.phone}.`,
                  bn: `বিষয়: ${form.giftType}। ${form.phone} নম্বরে যোগাযোগ করা হবে।`,
                })}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: '',
                    phone: '',
                    email: '',
                    organization: '',
                    giftType: 'Corporate General',
                    message: '',
                  });
                }}
                className="mt-3 rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-4 py-1.5 text-xs font-bold text-white"
              >
                {pick(lang, { en: 'Send Another', bn: 'আরেকটি পাঠান' })}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-3.5 space-y-2.5">
              <div className="grid gap-2.5 sm:grid-cols-2">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={pick(lang, { en: 'Name *', bn: 'নাম *' })}
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-xs outline-none focus:border-green-600 sm:text-sm"
                />
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder={pick(lang, { en: 'Phone *', bn: 'ফোন নম্বর *' })}
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-xs outline-none focus:border-green-600 sm:text-sm"
                />
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder={pick(lang, { en: 'Email (optional)', bn: 'ইমেইল (ঐচ্ছিক)' })}
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-xs outline-none focus:border-green-600 sm:text-sm"
                />
                <input
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  placeholder={pick(lang, { en: 'Organization Name', bn: 'প্রতিষ্ঠানের নাম' })}
                  className="w-full rounded-xl border border-black/15 px-3 py-2 text-xs outline-none focus:border-green-600 sm:text-sm"
                />
              </div>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={pick(lang, {
                  en: 'Your message / quantity / gift details...',
                  bn: 'আপনার বার্তা, পরিমাণ বা গিফট প্যাকের বিবরণ...',
                })}
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-xs outline-none focus:border-green-600 sm:text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:brightness-110 sm:text-sm"
              >
                {pick(lang, { en: 'Submit', bn: 'সাবমিট করুন' })}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 3 Gift Cards: Stakeholders, Dealers, Clients */}
      <div className="grid gap-5 md:grid-cols-3">
        {GIFT_CARDS.map((card) => {
          const titleText = pick(lang, card.title);
          return (
            <div
              key={card.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white shadow-soft transition hover:-translate-y-0.5 hover:border-green-500"
            >
              <div>
                <div className="flex min-h-[160px] flex-col items-center justify-center bg-gradient-to-br from-red-900 via-stone-900 to-green-900 p-6 text-center text-white">
                  <span className="rounded-full bg-white/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                    {pick(lang, card.badge)}
                  </span>
                  <h2 className="mt-3 text-xl font-extrabold">{titleText}</h2>
                </div>
                <div className="p-5 text-center">
                  <p className="text-sm text-ink/75">{pick(lang, card.desc)}</p>
                </div>
              </div>

              <div className="px-5 pb-5 text-center">
                <button
                  type="button"
                  onClick={() => handleGiftRequest(titleText)}
                  className="rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-6 py-2 text-xs font-extrabold text-white shadow-sm transition hover:brightness-110"
                >
                  {pick(lang, { en: 'Request For Gift', bn: 'গিফটের জন্য অনুরোধ' })}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Why Choose Corporate */}
      <div>
        <div className="mb-5 text-center">
          <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
            {pick(lang, {
              en: 'Why Choose Home Bites Corporate?',
              bn: 'কর্পোরেট সেবায় কেন হোম বাইটস বেছে নেবেন?',
            })}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CORPORATE_FEATURES.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-black/10 bg-white p-5 text-center shadow-soft transition hover:border-green-400"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 text-xs font-extrabold text-white">
                {idx + 1}
              </span>
              <h3 className="mt-3 text-base font-extrabold text-ink">
                {pick(lang, item.title)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                {pick(lang, item.desc)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Our Corporate Clients */}
      <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-soft sm:p-6">
        <h2 className="text-center text-xl font-extrabold text-ink sm:text-2xl">
          {pick(lang, { en: 'Our Corporate Clients', bn: 'আমাদের কর্পোরেট ক্লায়েন্টসমূহ' })}
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CORPORATE_CLIENTS.map((client, idx) => (
            <div
              key={idx}
              className="flex min-h-[76px] items-center justify-center rounded-xl border border-black/10 bg-gradient-to-r from-red-50/60 via-green-50/60 to-red-50/60 px-3 py-3 text-center text-xs font-extrabold text-ink/85 sm:text-sm"
            >
              {pick(lang, client)}
            </div>
          ))}
        </div>
      </div>

      {/* Some Successful Handover */}
      <div>
        <h2 className="mb-4 text-center text-xl font-extrabold text-ink sm:text-2xl">
          {pick(lang, { en: 'Some Successful Handover', bn: 'সফল হ্যান্ডওভারসমূহ' })}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {HANDOVERS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-black/10 bg-white p-5 shadow-soft"
            >
              <span className="inline-block rounded-full bg-green-100 px-2.5 py-0.5 text-[11px] font-bold text-green-800">
                {pick(lang, { en: `Handover #${idx + 1}`, bn: `হ্যান্ডওভার #${idx + 1}` })}
              </span>
              <h3 className="mt-2 text-base font-extrabold text-ink">
                {pick(lang, item.title)}
              </h3>
              <p className="mt-1.5 text-sm text-ink/75">{pick(lang, item.detail)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div
        id="corporate-cta"
        className="rounded-3xl bg-gradient-to-r from-red-800 via-green-800 to-red-800 px-5 py-8 text-center text-white shadow-md sm:px-8"
      >
        <h2 className="text-xl font-extrabold sm:text-2xl">
          {pick(lang, {
            en: 'Want to be a Corporate Customer?',
            bn: 'কর্পোরেট কাস্টমার হতে চান?',
          })}
        </h2>
        <p className="mt-2 text-xs text-white/90 sm:text-sm">
          {pick(lang, {
            en: `Call us at ${HELPLINE.phone} or email us at corporate@homebitesbd.com`,
            bn: `কল করুন ${HELPLINE.phone} নম্বরে অথবা ইমেইল করুন corporate@homebitesbd.com ঠিকানায়`,
          })}
        </p>
        <a
          href="#corporate-inquiry-form"
          className="mt-4 inline-block rounded-full bg-white px-6 py-2.5 text-xs font-extrabold text-green-900 shadow-sm transition hover:bg-amber-50 sm:text-sm"
        >
          {pick(lang, { en: 'Request a Quote', bn: 'কোটেশনের জন্য অনুরোধ করুন' })}
        </a>
      </div>
    </section>
  );
}