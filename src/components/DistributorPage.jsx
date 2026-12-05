import { useState } from 'react';
import { bdt, HELPLINE, PRODUCTS } from '../data/catalog';
import { pick } from '../data/i18n';
import ProductCard from './ProductCard';

const BENEFITS = [
  {
    title: {
      en: 'Safe & Halal Essentials',
      bn: 'নিরাপদ ও হালাল খাদ্যপণ্য',
    },
    desc: {
      en: 'Trusted daily staples, spices, honey, oils, and family groceries with strong repeat demand.',
      bn: 'চাল, ডাল, তেল, মসলা, মধুসহ নিয়মিত চাহিদাসম্পন্ন নিত্যপণ্যের বিশ্বস্ত কালেকশন।',
    },
  },
  {
    title: {
      en: 'Attractive Profit Margin',
      bn: 'কম বিনিয়োগে ভালো লাভের সুযোগ',
    },
    desc: {
      en: 'Competitive distributor pricing designed for sustainable margins and steady monthly growth.',
      bn: 'টেকসই লাভ ও ধারাবাহিক মাসিক প্রবৃদ্ধির উপযোগী ডিস্ট্রিবিউটর প্রাইসিং।',
    },
  },
  {
    title: {
      en: 'Retail Network Support',
      bn: 'সেলস টিমের মাধ্যমে রিটেইল নেটওয়ার্ক',
    },
    desc: {
      en: 'Guidance and field coordination to expand reach across local grocery shops and mini-marts.',
      bn: 'স্থানীয় মুদি দোকান ও মিনি-মার্টগুলোতে বাজার সম্প্রসারণে সার্বিক সহযোগিতা।',
    },
  },
  {
    title: {
      en: 'Marketing & Promotions',
      bn: 'নিয়মিত মার্কেটিং ও প্রমোশন',
    },
    desc: {
      en: 'Campaign creatives, seasonal offers, and brand visibility to boost local customer pull.',
      bn: 'সিজনাল অফার, প্রমোশনাল ম্যাটেরিয়াল ও ব্র্যান্ড প্রচারণার মাধ্যমে চাহিদা বৃদ্ধি।',
    },
  },
  {
    title: {
      en: 'Fast Order Fulfillment',
      bn: 'দ্রুত পণ্য সরবরাহের নিশ্চয়তা',
    },
    desc: {
      en: 'Reliable stock dispatch within 24–72 hours of order confirmation based on zone.',
      bn: 'অর্ডার কনফার্মেশনের পর এলাকাভেদে ২৪–৭২ ঘণ্টার মধ্যে পণ্য সরবরাহের ব্যবস্থা।',
    },
  },
  {
    title: {
      en: 'Consistent Quality Check',
      bn: 'পণ্যের গুণগত মানের নিশ্চয়তা',
    },
    desc: {
      en: 'Careful sourcing and hygienic packaging so customers keep coming back.',
      bn: 'যথাযথ মান যাচাই ও স্বাস্থ্যসম্মত প্যাকেজিংয়ের মাধ্যমে গ্রাহকের আস্থা ধরে রাখা।',
    },
  },
];

const FAQS = [
  {
    q: {
      en: 'What is the approximate investment needed to become a distributor?',
      bn: 'ডিস্ট্রিবিউটরশিপ নিতে আনুমানিক কত বিনিয়োগ প্রয়োজন?',
    },
    a: {
      en: `Depending on territory size and sales volume, initial stock and working capital typically start from ${bdt(300000)}.`,
      bn: `এলাকার পরিধি ও বিক্রয় সম্ভাবনার ওপর ভিত্তি করে প্রাথমিক স্টক ও ওয়ার্কিং ক্যাপিটাল সাধারণত ${bdt(300000)} থেকে শুরু হতে পারে।`,
    },
  },
  {
    q: {
      en: 'Will sales officers or area coordinators be assigned?',
      bn: 'এলাকাভিত্তিক সেলস বা কোঅর্ডিনেশন সাপোর্ট কি পাওয়া যাবে?',
    },
    a: {
      en: 'Territory planning, order guidance, and promotional support are provided to help build local distribution smoothly.',
      bn: 'স্থানীয় রিটেইল বাজার গুছিয়ে নিতে টেরিটরি প্ল্যানিং, অর্ডার গাইডেন্স ও প্রমোশনাল সাপোর্ট দেওয়া হয়।',
    },
  },
  {
    q: {
      en: 'How quickly are distributor orders delivered?',
      bn: 'অর্ডার করার কত দিনের মধ্যে পণ্য পাওয়া যায়?',
    },
    a: {
      en: 'Standard dispatches are scheduled within 24 to 72 hours depending on location and stock availability.',
      bn: 'লোকেশন ও স্টক অনুযায়ী সাধারণত ২৪ থেকে ৭২ ঘণ্টার মধ্যে পণ্য ডেলিভারির ব্যবস্থা করা হয়।',
    },
  },
  {
    q: {
      en: 'Which products are included in the distribution lineup?',
      bn: 'ডিস্ট্রিবিউশনের আওতায় কোন কোন পণ্য থাকে?',
    },
    a: {
      en: 'Core groceries, rice, pulses, cooking oils, spices, tea, snacks, and seasonal items are available as per demand.',
      bn: 'চাহিদা অনুযায়ী চাল, ডাল, তেল, মসলা, চা, স্ন্যাক্স ও সিজনাল নিত্যপণ্য ডিস্ট্রিবিউশনে রাখা হয়।',
    },
  },
];

export default function DistributorPage({
  lang,
  onBackHome,
  getQty,
  onAdd,
  onInc,
  onDec,
}) {
  const [openFaq, setOpenFaq] = useState(0);
  const [hasExperience, setHasExperience] = useState('yes');
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    district: '',
    thana: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const featuredItems = (PRODUCTS || []).slice(0, 8);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-[1440px] space-y-10 px-3 py-6 sm:px-5">
      {/* Top Hero Banner with Image + Left Gradient Overlay */}
      <div
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(11, 59, 36, 0.92) 0%, rgba(11, 59, 36, 0.65) 48%, rgba(11, 59, 36, 0.1) 100%), url('/images/banners/banner-distributor.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
        }}
        className="rounded-3xl p-6 text-white shadow-md sm:min-h-[240px] sm:p-8 lg:min-h-[270px]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
              {pick(lang, { en: 'Distribution Partnership', bn: 'ডিস্ট্রিবিউশন পার্টনারশিপ' })}
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold leading-tight sm:text-4xl">
              {pick(lang, {
                en: 'Become a Home Bites Distributor',
                bn: 'হোম বাইটস-এর ডিস্ট্রিবিউটর হোন',
              })}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-white/90 sm:text-base">
              {pick(lang, {
                en: 'Partner with us to deliver pure, safe, and everyday groceries to households and retailers across Sylhet and beyond.',
                bn: 'নিরাপদ, বিশুদ্ধ ও নিত্যপ্রয়োজনীয় খাদ্যপণ্য মানুষের দোরগোড়ায় পৌঁছে দিতে আমাদের ডিস্ট্রিবিউশন নেটওয়ার্কে যুক্ত হোন।',
              })}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href="#distributor-apply"
                className="rounded-full bg-white px-5 py-2 text-xs font-extrabold text-green-900 shadow-sm transition hover:bg-amber-50 sm:text-sm"
              >
                {pick(lang, { en: 'Apply Now', bn: 'এখনই আবেদন করুন' })}
              </a>
              <a
                href={`tel:${HELPLINE.phone}`}
                className="rounded-full border border-white/35 bg-white/10 px-5 py-2 text-xs font-bold text-white backdrop-blur transition hover:bg-white/20 sm:text-sm"
              >
                {pick(lang, { en: 'Call', bn: 'কল করুন' })}: {HELPLINE.phone}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="self-start rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold text-red-700 shadow-sm transition hover:bg-white"
          >
            {pick(lang, { en: '← Back to Home', bn: '← হোমে ফিরুন' })}
          </button>
        </div>
      </div>

      {/* About & Why Distribution */}
      <div className="grid gap-6 rounded-2xl border border-black/10 bg-white p-5 shadow-soft lg:grid-cols-3 sm:p-6">
        <div className="lg:col-span-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-red-700">
            {pick(lang, { en: 'Who We Are & Why Partner', bn: 'আমাদের পরিচিতি ও লক্ষ্য' })}
          </span>
          <h2 className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">
            {pick(lang, {
              en: 'Growing Together With Trusted Local Distributors',
              bn: 'বিশ্বস্ত ডিস্ট্রিবিউটরদের সাথে নিয়ে এগিয়ে চলা',
            })}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/80">
            {pick(lang, {
              en: 'Home Bites focuses on quality-checked staples, spices, oils, honey, and daily kitchen essentials. Our distributors play a key role in connecting dependable products with local shops and families.',
              bn: 'হোম বাইটস দৈনন্দিন চাল, ডাল, তেল, মসলা, মধু ও নিত্যপ্রয়োজনীয় গ্রোসারি পণ্যের গুণগত মান ও সহজলভ্যতা নিয়ে কাজ করে। স্থানীয় খুচরা বাজার ও গ্রাহকদের কাছে নিয়মিত পণ্য পৌঁছে দেওয়ার ক্ষেত্রে আমাদের ডিস্ট্রিবিউটররা সবচেয়ে গুরুত্বপূর্ণ অংশীদার।',
            })}
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-red-50 via-green-50 to-red-50 p-5 ring-1 ring-green-200/70">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-green-800">
              {pick(lang, { en: 'Quick Highlights', bn: 'এক নজরে মূল বিষয়' })}
            </p>
            <ul className="mt-3 space-y-2 text-sm font-semibold text-ink/85">
              <li>✓ {pick(lang, { en: '24–72h Dispatch Window', bn: '২৪–৭২ ঘণ্টায় ডিসপ্যাচ সাপোর্ট' })}</li>
              <li>✓ {pick(lang, { en: 'Daily & Seasonal SKU Range', bn: 'নিত্যপণ্য ও সিজনাল আইটেম' })}</li>
              <li>✓ {pick(lang, { en: 'Direct Helpline & WhatsApp', bn: 'সরাসরি হেল্পলাইন ও হোয়াটসঅ্যাপ' })}</li>
            </ul>
          </div>
          <p className="mt-4 text-xs font-bold text-red-700">
            {pick(lang, {
              en: 'Direct Support: 01759945057',
              bn: 'সরাসরি যোগাযোগ: ০১৭৫৯৯৪৫০৫৭',
            })}
          </p>
        </div>
      </div>

      {/* Benefits Grid */}
      <div>
        <div className="mb-4">
          <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
            {pick(lang, {
              en: 'Why Become a Distributor?',
              bn: 'ডিস্ট্রিবিউটর কেন হবেন?',
            })}
          </h2>
          <p className="text-sm text-ink/65">
            {pick(lang, {
              en: 'Key advantages built to support your distribution business',
              bn: 'আপনার ডিস্ট্রিবিউশন ব্যবসা এগিয়ে নিতে মূল সুবিধাগুলো',
            })}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-black/10 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-green-400"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 text-xs font-extrabold text-white">
                {index + 1}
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

      {/* FAQ Section */}
      <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-soft sm:p-6">
        <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
          {pick(lang, { en: 'Frequently Asked Questions', bn: 'আপনার জিজ্ঞাসা' })}
        </h2>
        <div className="mt-4 space-y-2.5">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-black/10 bg-cream/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-bold text-ink"
                >
                  <span>{pick(lang, faq.q)}</span>
                  <span className="shrink-0 rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-2.5 py-0.5 text-xs font-extrabold text-white">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-black/5 bg-white px-4 py-3 text-sm text-ink/80">
                    {pick(lang, faq.a)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Lineup Preview */}
      <div>
        <div className="mb-4">
          <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
            {pick(lang, { en: 'Featured Products in Lineup', bn: 'আমাদের প্রধান পণ্যসমূহ' })}
          </h2>
          <p className="text-sm text-ink/65">
            {pick(lang, {
              en: 'Popular items across groceries, spices, oils, and daily essentials',
              bn: 'গ্রোসারি, মসলা, তেল ও নিত্যপ্রয়োজনীয় জনপ্রিয় কিছু পণ্য',
            })}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {featuredItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              lang={lang}
              getQty={getQty}
              onAdd={onAdd}
              onInc={onInc}
              onDec={onDec}
            />
          ))}
        </div>
      </div>

      {/* Application Form with Yes/No Experience Toggle */}
      <div
        id="distributor-apply"
        className="rounded-2xl border border-black/10 bg-white p-5 shadow-soft sm:p-6"
      >
        <div className="mb-5">
          <span className="inline-block rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-3 py-1 text-[11px] font-bold text-white">
            {pick(lang, { en: 'Distributor Inquiry', bn: 'ডিস্ট্রিবিউটর হতে আগ্রহী?' })}
          </span>
          <h2 className="mt-2 text-xl font-extrabold text-ink sm:text-2xl">
            {pick(lang, {
              en: 'Apply for Distributorship',
              bn: 'ডিস্ট্রিবিউটরশিপের জন্য আবেদন ফর্ম',
            })}
          </h2>
        </div>

        {submitted ? (
          <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
            <p className="text-base font-extrabold text-green-800">
              {pick(lang, {
                en: 'Thank you! Your distributor inquiry has been submitted.',
                bn: 'ধন্যবাদ! আপনার ডিস্ট্রিবিউটর আবেদনটি সফলভাবে জমা হয়েছে।',
              })}
            </p>
            <p className="mt-1 text-xs text-ink/70">
              {pick(lang, {
                en: `Experience in distribution: ${hasExperience === 'yes' ? 'Yes' : 'No'}. Our team will call ${form.phone} soon.`,
                bn: `ডিস্ট্রিবিউশন অভিজ্ঞতা: ${hasExperience === 'yes' ? 'হ্যাঁ' : 'না'}। শীঘ্রই ${form.phone} নম্বরে যোগাযোগ করা হবে।`,
              })}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setForm({
                  fullName: '',
                  phone: '',
                  district: '',
                  thana: '',
                  budget: '',
                  message: '',
                });
              }}
              className="mt-4 rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-6 py-2 text-xs font-bold text-white"
            >
              {pick(lang, { en: 'Submit Another', bn: 'নতুন আবেদন করুন' })}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-ink/80">
                {pick(lang, {
                  en: 'Are you currently involved in any distribution business?',
                  bn: 'বর্তমানে আপনি কি কোনো ডিস্ট্রিবিউশন ব্যবসার সাথে জড়িত?',
                })}
              </label>
              <div className="mt-2 flex gap-3">
                {[
                  { id: 'yes', en: 'Yes', bn: 'হ্যাঁ' },
                  { id: 'no', en: 'No', bn: 'না' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setHasExperience(opt.id)}
                    className={`rounded-full px-5 py-1.5 text-xs font-extrabold transition ${
                      hasExperience === opt.id
                        ? 'bg-gradient-to-r from-red-700 via-green-700 to-red-700 text-white shadow-sm'
                        : 'border border-black/15 bg-white text-ink/75 hover:border-green-600'
                    }`}
                  >
                    {pick(lang, opt)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <input
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder={pick(lang, { en: 'Your Full Name *', bn: 'আপনার পূর্ণ নাম *' })}
                className="rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
              />
              <input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder={pick(lang, { en: 'Mobile / WhatsApp Number *', bn: 'মোবাইল / হোয়াটসঅ্যাপ নম্বর *' })}
                className="rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
              />
              <input
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                placeholder={pick(lang, { en: 'District (e.g. Sylhet)', bn: 'জেলা (যেমন: সিলেট)' })}
                className="rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
              />
              <input
                value={form.thana}
                onChange={(e) => setForm({ ...form, thana: e.target.value })}
                placeholder={pick(lang, { en: 'Thana / Area', bn: 'থানা / এলাকা' })}
                className="rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
              />
              <input
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                placeholder={pick(lang, { en: 'Estimated Investment (BDT)', bn: 'আনুমানিক বিনিয়োগ (টাকা)' })}
                className="rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
              />
              <input
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={pick(lang, { en: 'Additional Notes', bn: 'অতিরিক্ত কোনো তথ্য' })}
                className="rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
              />
            </div>

            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-red-700 via-green-700 to-red-700 px-8 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
            >
              {pick(lang, { en: 'Submit Application', bn: 'আবেদন জমা দিন' })}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}