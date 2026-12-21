import Image from 'next/image';
import { featuredCase, rescueCard, lapets, splitCase, gridCards, type GridCard } from '@/content/site';
import Media from './Media';
import PillBar from './PillBar';

const gridThemes: Record<GridCard['theme'], { card: string; sub: string; cta: string }> = {
  teal: { card: 'bg-teal text-white', sub: 'text-teal-light', cta: 'bg-white/10 text-white' },
  white: { card: 'bg-white text-ink', sub: 'text-[#333340]', cta: 'bg-ink text-white' },
  rust: { card: 'bg-rust text-white', sub: 'text-white', cta: 'bg-black/20 text-white' },
  gray: { card: 'bg-[#EDEDEF] text-ink', sub: 'text-[#333340]', cta: 'bg-ink text-white' },
};

export default function Cases() {
  const f = featuredCase;
  return (
    <section id="cases" className="mx-auto flex max-w-[1220px] flex-col gap-5 px-3 lg:px-16 sm:px-7">
      {/* Featured case: centered, white */}
      <article className="flex flex-col items-center gap-[22px] rounded-card bg-white px-6 pb-10 pt-14 sm:pt-24 text-center sm:px-10">
        <span className="font-wide text-3xl font-extrabold">{f.brand}</span>
        <h2 className="font-wide max-w-[630px] text-[clamp(30px,4.6vw,62px)] font-bold tracking-[-0.035em] [text-wrap:balance] leading-[1.08]">{f.title}</h2>
        <p className="max-w-[530px] text-[15px] leading-[1.65] sm:text-base text-body">{f.text}</p>
        <div className="relative my-2 aspect-[3/1] w-full max-w-[750px] scale-y-[1.45] [clip-path:inset(16%_0)]" role="img" aria-label={f.imageLabel}>
          <Image src={f.device} alt="" fill unoptimized />
          <svg viewBox="0 0 750 250" className="absolute inset-0 w-full" aria-hidden="true">
            <defs>
              <filter id="screen-detail" colorInterpolationFilters="sRGB">
                <feConvolveMatrix order="3" kernelMatrix="0 -.5 0 -.5 3 -.5 0 -.5 0" />
                <feComponentTransfer>
                  <feFuncR type="linear" slope="1.29" intercept="-.08" />
                  <feFuncG type="linear" slope="1.31" intercept="-.08" />
                  <feFuncB type="linear" slope="1.19" intercept="-.08" />
                </feComponentTransfer>
              </filter>
            </defs>
            <foreignObject width="750" height="250">
              <div className="deovita-display">
                <Image src={f.image} alt="" width={820} height={460} unoptimized />
              </div>
            </foreignObject>
          </svg>
        </div>
        <PillBar logo={f.logo} name={f.brand} subtitle={f.subtitle} stats={f.stats} cta={f.cta} />
      </article>

      {/* Full-color service card */}
      <article id="resgate" className="flex flex-col items-center gap-[22px] overflow-hidden rounded-card bg-brand px-6 pt-14 sm:pt-24 text-center text-white sm:px-10">
        <span className="text-[13px] text-brand-light">{rescueCard.eyebrow}</span>
        <h2 className="font-wide max-w-[720px] text-[clamp(30px,4.6vw,62px)] font-bold tracking-[-0.035em] [text-wrap:balance] leading-[1.08]">{rescueCard.title}</h2>
        <p className="max-w-[510px] text-[15px] leading-[1.65] sm:text-base text-brand-light">{rescueCard.text}</p>
        <a href={rescueCard.cta.href} className="btn bg-white/20 text-white">
          {rescueCard.cta.label} →
        </a>
        <Media src={rescueCard.image} label={rescueCard.imageLabel} className="mt-5 translate-y-3 aspect-[16/7] w-full max-w-[780px]" />
      </article>

      {/* Split card: text left, phone right */}
      <article id="lapets" className="flex flex-col overflow-hidden rounded-card bg-petal px-5 pb-6 pt-12 text-petal-ink sm:px-12 sm:pb-12 sm:pt-20">
        <div className="grid items-center gap-8 sm:px-5 md:grid-cols-[1.15fr_1fr]">
          <div className="flex min-w-0 md:pb-10 flex-col gap-[22px]">
            <span className="font-wide text-lg font-extrabold">{lapets.brand}</span>
            <h2 className="font-wide text-[clamp(30px,4.5vw,60px)] font-bold tracking-[-0.035em] [text-wrap:balance] leading-[1.08]">{lapets.title}</h2>
            <p className="text-[15px] leading-[1.65] sm:text-base text-petal-body">{lapets.text}</p>
          </div>
          <Media src={lapets.image} label={lapets.imageLabel} className="mx-auto aspect-[4/5] w-4/5 max-w-[370px] self-end" />
        </div>
        <PillBar logo={{ letter: 'L', color: '#2A1745' }} name={lapets.brand} subtitle={lapets.site} cta={lapets.cta} barClass="bg-petal-deep" ctaClass="bg-petal-ink text-white" nameClass="text-petal-ink" />
      </article>

      {/* Mirrored split card: image left, text right */}
      <article className="flex flex-col gap-9 rounded-card bg-white px-5 pb-6 pt-12 sm:px-12 sm:pb-12 sm:pt-20">
        <div className="flex flex-col-reverse items-center gap-10 sm:px-5 md:flex-row md:gap-16">
          <Media src={splitCase.image} label={splitCase.imageLabel} className="aspect-square w-4/5 max-w-[400px] md:w-[42%]" />
          <div className="flex min-w-0 md:flex-1 flex-col gap-[22px]">
            <span className="font-wide text-lg font-extrabold">{splitCase.brand}</span>
            <h2 className="font-wide text-[clamp(30px,4.25vw,58px)] font-bold tracking-[-0.035em] [text-wrap:balance] leading-[1.1]">{splitCase.title}</h2>
            <p className="text-[15px] leading-[1.65] sm:text-base text-body">{splitCase.text}</p>
          </div>
        </div>
        <PillBar logo={splitCase.logo} name={splitCase.brand} subtitle={splitCase.subtitle} cta={splitCase.cta} />
      </article>

      {/* 2x2 grid of colored cards */}
      <div id="servicos" className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {gridCards.map((c) => {
          const t = gridThemes[c.theme];
          return (
            <article key={c.title} className={`flex flex-col items-center gap-4 overflow-hidden rounded-card px-5 pb-0 pt-12 sm:px-10 sm:pt-16 text-center ${t.card}`}>
              <span className={`text-[13px] ${t.sub}`}>{c.eyebrow}</span>
              <h3 className="font-wide text-[clamp(28px,3vw,40px)] font-bold tracking-[-0.035em] [text-wrap:balance] leading-[1.1]">{c.title}</h3>
              <p className={`max-w-[360px] text-[15px] leading-relaxed ${t.sub}`}>{c.text}</p>
              <a href={c.cta.href} className={`btn mb-5 ${t.cta}`}>
                {c.cta.label} →
              </a>
              <Media src={c.image} label={c.imageLabel} className="mt-auto aspect-[4/3] w-4/5 max-w-[340px] translate-y-[12%]" />
            </article>
          );
        })}
      </div>
    </section>
  );
}
