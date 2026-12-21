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
      <div className="mx-auto flex max-w-[1000px] flex-wrap gap-14 px-6 py-24">
        <div className="flex flex-[1_1_220px] flex-col gap-[18px]">
          <Icon name={highlightFeature.icon} size={34} />
          <h2 className="font-wide text-[40px] font-extrabold leading-[1.05]">{highlightFeature.title}</h2>
          <p className="text-[13px] leading-relaxed text-[#333340]">{highlightFeature.text}</p>
          <SeeMore href={highlightFeature.href} />
        </div>
        <div className="grid flex-[3_1_520px] grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-x-10 gap-y-14">
          {highlights.map((h) => (
            <div key={h.title} className="flex flex-col gap-2.5">
              <Icon name={h.icon} size={26} />
              <h3 className="font-wide text-[17px] font-extrabold leading-[1.15]">{h.title}</h3>
              <p className="text-xs leading-relaxed text-[#333340]">{h.text}</p>
              {h.href && <SeeMore href={h.href} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
