import { highlightFeature, highlights } from '@/content/site';
import Icon from './Icon';

function SeeMore({ href }: { href: string }) {
  return (
    <a href={href} className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink">
      Ver mais <Icon name="arrowUpRight" size={12} />
    </a>
  );
}

export default function Highlights() {
  return (
    <section id="destaques" className="bg-mist">
      <div className="mx-auto flex max-w-[1100px] flex-wrap gap-16 px-7 py-20 lg:gap-20 lg:px-14 lg:py-32">
        <div className="flex flex-[1_1_220px] flex-col gap-[18px]">
          <Icon name={highlightFeature.icon} size={34} />
          <h2 className="font-wide text-[clamp(36px,3.6vw,50px)] tracking-tight font-extrabold leading-[1.05]">{highlightFeature.title}</h2>
          <p className="text-[15px] leading-relaxed text-[#333340]">{highlightFeature.text}</p>
          <SeeMore href={highlightFeature.href} />
        </div>
        <div className="grid flex-[3_1_520px] grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 sm:gap-x-9 lg:gap-y-20">
          {highlights.map((h) => (
            <div key={h.title} className="flex flex-col gap-2.5">
              <Icon name={h.icon} size={26} />
              <h3 className="font-wide text-[clamp(15px,1.5vw,20px)] tracking-tight font-extrabold leading-[1.15]">{h.title}</h3>
              <p className="text-[13px] leading-relaxed text-[#333340]">{h.text}</p>
              {h.href && <SeeMore href={h.href} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
