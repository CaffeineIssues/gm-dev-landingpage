import type { Stat } from '@/content/site';
import Icon from './Icon';

type Props = {
  logo: { letter: string; color: string };
  name: string;
  subtitle: string;
  stats?: Stat[];
  cta: { label: string; href: string };
  barClass?: string;
  ctaClass?: string;
  nameClass?: string;
};

/** Rounded bar at the bottom of a case card: client mark, a few stats and a call to action. */
export default function PillBar({ logo, name, subtitle, stats = [], cta, barClass = 'bg-mist', ctaClass = 'bg-ink text-white', nameClass = 'text-ink' }: Props) {
  const external = cta.href.startsWith('http');
  return (
    <div className={`flex w-full flex-wrap items-center justify-between gap-x-5 gap-y-5 rounded-[28px] p-5 text-left sm:p-8 lg:rounded-full lg:px-12 ${barClass}`}>
      <div className="flex items-center gap-3">
        <span className="font-wide flex h-9 w-9 items-center justify-center rounded-[9px] text-[15px] font-extrabold text-white" style={{ background: logo.color }} aria-hidden="true">
          {logo.letter}
        </span>
        <span className={`text-[13px] leading-snug ${nameClass}`}>
          {name}
          <br />
          <span className="text-muted">{subtitle}</span>
        </span>
      </div>
      {stats.map((s) => (
        <div key={s.value} className="flex items-center gap-2.5 text-[13px] leading-snug text-[#333340]">
          <Icon name={s.icon} />
          <span>
            <strong className="block text-ink">{s.value}</strong>
            {s.label}
          </span>
        </div>
      ))}
      <a href={cta.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`btn w-full sm:w-auto ${ctaClass}`}>
        {cta.label} →
      </a>
    </div>
  );
}
