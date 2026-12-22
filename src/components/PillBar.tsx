import Image from 'next/image';
import type { Stat } from '@/content/site';
import Icon from './Icon';

type Props = {
  logo: string;
  logoViewBox?: string;
  name: string;
  subtitle: string;
  stats?: Stat[];
  cta?: { label: string; href: string };
  action?: React.ReactNode;
  barClass?: string;
  ctaClass?: string;
  nameClass?: string;
};

/** Rounded bar at the bottom of a case card: client mark, a few stats and a call to action. */
export default function PillBar({ logo, logoViewBox, name, subtitle, stats = [], cta, action, barClass = 'bg-mist', ctaClass = 'bg-ink text-white', nameClass = 'text-ink' }: Props) {
  const external = cta?.href.startsWith('http');
  return (
    <div className={`flex w-full flex-wrap items-center justify-between gap-x-5 gap-y-5 rounded-[28px] p-5 text-left sm:p-8 lg:rounded-full lg:px-12 ${barClass}`}>
      <div className="flex items-center gap-3">
        {logoViewBox ? (
          <svg viewBox={logoViewBox} className="h-10 w-10 shrink-0 overflow-hidden" aria-hidden="true">
            <image href={logo} width="1920" height="609" />
          </svg>
        ) : (
          <Image src={logo} width={40} height={40} alt="" className="h-10 w-10 shrink-0 object-contain" unoptimized />
        )}
        <span className={`flex flex-col gap-1 text-[13px] leading-snug ${nameClass}`}>
          {name}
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
      {cta ? <a href={cta.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`btn w-full sm:w-auto ${ctaClass}`}>
        {cta.label} →
      </a> : action}
    </div>
  );
}
