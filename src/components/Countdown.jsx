import { useEffect, useRef, useState } from 'react';
import { tr } from '../data/i18n';

const pad = (n) => String(n).padStart(2, '0');

const nextTarget = (mode) => {
  const now = new Date();
  const target = new Date(now);
  if (mode === 'hourly') {
    target.setMinutes(60, 0, 0);
  } else {
    target.setHours(24, 0, 0, 0);
  }
  return target;
};

const remaining = (target) => {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    total: diff,
    hours: Math.floor(diff / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
  };
};

/** Compact deal timer used in section headers. */
export default function Countdown({ mode = 'daily', lang, className = '' }) {
  const targetRef = useRef(nextTarget(mode));
  const [time, setTime] = useState(() => remaining(targetRef.current));

  useEffect(() => {
    targetRef.current = nextTarget(mode);
    setTime(remaining(targetRef.current));

    const id = setInterval(() => {
      const next = remaining(targetRef.current);
      if (next.total <= 0) {
        targetRef.current = nextTarget(mode);
        setTime(remaining(targetRef.current));
      } else {
        setTime(next);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [mode]);

  const cells = [
    { value: pad(time.hours), label: tr(lang, 'hours') },
    { value: pad(time.minutes), label: tr(lang, 'mins') },
    { value: pad(time.seconds), label: tr(lang, 'secs') },
  ];

  return (
    <div
      className={`flex items-center gap-2 rounded-full bg-brand-900 px-2.5 py-1.5 text-white shadow-soft ${className}`}
    >
      <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-white/70 sm:inline">
        {tr(lang, 'endsIn')}
      </span>
      <div className="flex items-center gap-1">
        {cells.map((cell, i) => (
          <span key={cell.label} className="flex items-center gap-1">
            <span className="flex flex-col items-center">
              <span className="min-w-[24px] rounded-md bg-white/10 px-1 text-center text-[13px] font-bold tabular-nums leading-5">
                {cell.value}
              </span>
              <span className="text-[8px] font-medium uppercase tracking-wide text-white/50">
                {cell.label}
              </span>
            </span>
            {i < cells.length - 1 && <span className="pb-3 text-[11px] font-bold text-white/40">:</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
