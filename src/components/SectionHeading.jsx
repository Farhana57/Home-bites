import { ArrowUpRight } from './Icons';
import Countdown from './Countdown';
import { tr } from '../data/i18n';

export default function SectionHeading({
  emoji,
  title,
  subtitle,
  lang,
  countdown,
  onViewAll,
  tone = 'default',
}) {
  const warm = tone === 'warm';

  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 sm:mb-5">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-xl shadow-soft ring-1 ${
            warm
              ? 'bg-white/80 ring-orange-200'
              : 'bg-white ring-black/5'
          }`}
        >
          {emoji}
        </span>
        <div className="min-w-0">
          <h2 className="text-[19px] font-extrabold leading-tight tracking-tight text-ink sm:text-[22px]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 line-clamp-1 text-xs text-ink/55 sm:text-[13px]">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {countdown && <Countdown mode={countdown} lang={lang} />}
        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold text-ink/70 transition hover:border-brand-300 hover:text-brand-700"
          >
            {tr(lang, 'viewAll')}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
