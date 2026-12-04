import { CardIcon, HeadsetIcon, ShieldIcon, TruckIcon } from './Icons';
import { pick } from '../data/i18n';
import { SERVICE_FEATURES } from '../data/catalog';

const ICONS = {
  truck: TruckIcon,
  shield: ShieldIcon,
  headset: HeadsetIcon,
  card: CardIcon,
};

export default function FeatureStrip({ lang }) {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-3 sm:px-5">
      <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-soft sm:grid-cols-2 xl:grid-cols-4">
        {SERVICE_FEATURES.map((feature, index) => {
          const Icon = ICONS[feature.icon];
          return (
            <div
              key={feature.id}
              className={`group flex items-center gap-3 px-4 py-4 transition hover:bg-brand-50/60 sm:px-5 ${
                index !== 0 ? 'border-t border-black/5 sm:border-t-0' : ''
              } ${index % 2 === 1 ? 'sm:border-l' : ''} ${
                index >= 2 ? 'xl:border-t-0' : ''
              } xl:border-l xl:first:border-l-0`}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/60 transition group-hover:from-brand-600 group-hover:to-brand-500 group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-bold text-ink">{pick(lang, feature.title)}</p>
                <p className="truncate text-[11.5px] text-ink/55">{pick(lang, feature.text)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
