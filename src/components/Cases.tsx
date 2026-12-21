import { featuredCase, rescueCard, lapets, splitCase, gridCards, type GridCard } from '@/content/site';
import Media from './Media';
import PillBar from './PillBar';

const gridThemes: Record<GridCard['theme'], { card: string; sub: string; cta: string; slot: string; slotText: string }> = {
  teal: { card: 'bg-teal text-white', sub: 'text-teal-light', cta: 'bg-white/20 text-white', slot: 'bg-white/10', slotText: 'text-teal-light' },
  white: { card: 'bg-white text-ink shadow-card', sub: 'text-[#333340]', cta: 'bg-ink text-white', slot: 'bg-mist', slotText: 'text-muted' },
  rust: { card: 'bg-rust text-white', sub: 'text-white', cta: 'bg-black/20 text-white', slot: 'bg-white/10', slotText: 'text-white' },
  gray: { card: 'bg-[#EDEDEF] text-ink', sub: 'text-[#333340]', cta: 'bg-ink text-white', slot: 'bg-[#E2E2E6]', slotText: 'text-muted' },
};

export default function Cases() {
  const f = featuredCase;
  return (
    <section id="cases" className="mx-auto flex max-w-[940px] flex-col gap-6 px-5 py-24">
      {/* Featured case: centered, white */}
      <article className="flex flex-col items-center gap-[22px] rounded-card bg-white px-6 pb-10 pt-[72px] text-center shadow-card sm:px-10">
        <span className="font-wide text-2xl font-extrabold">{f.brand}</span>
        <h2 className="font-wide max-w-[640px] text-[clamp(30px,4.2vw,50px)] font-extrabold leading-[1.08]">{f.title}</h2>
        <p className="max-w-[460px] text-sm leading-[1.7] text-body">{f.text}</p>
        <Media src={f.image} label={f.imageLabel} className="my-6 aspect-[2/1] w-full max-w-[600px] rounded-2xl" />
        <PillBar logo={f.logo} name={f.brand} subtitle={f.subtitle} stats={f.stats} cta={f.cta} />
      </article>

      {/* Full-color service card */}
      <article className="flex flex-col items-center gap-[22px] overflow-hidden rounded-card bg-brand px-6 pt-[72px] text-center text-white sm:px-10">
        <span className="text-[13px] text-brand-light">{rescueCard.eyebrow}</span>
        <h2 className="font-wide max-w-[660px] text-[clamp(30px,4.2vw,50px)] font-extrabold leading-[1.08]">{rescueCard.title}</h2>
        <p className="max-w-[440px] text-sm leading-[1.7] text-brand-light">{rescueCard.text}</p>
        <a href={rescueCard.cta.href} className="btn bg-white/20 text-white">
          {rescueCard.cta.label} →
        </a>
        <Media src={rescueCard.image} label={rescueCard.imageLabel} tone="bg-white/10" textTone="text-brand-light" className="mt-5 aspect-[16/7] w-full max-w-[640px] rounded-t-2xl" />
      </article>

      {/* Split card: text left, phone right */}
      <article id="lapets" className="flex flex-col gap-9 overflow-hidden rounded-card bg-petal px-6 pb-10 pt-16 text-petal-ink sm:px-14">
        <div className="flex flex-wrap items-center gap-8">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-[22px]">
            <span className="font-wide text-lg font-extrabold">{lapets.brand}</span>
            <h2 className="font-wide text-[clamp(30px,4vw,48px)] font-extrabold leading-[1.08]">{lapets.title}</h2>
            <p className="text-sm leading-[1.7] text-petal-body">{lapets.text}</p>
          </div>
          <Media src={lapets.image} label={lapets.imageLabel} tone="bg-petal-deep" textTone="text-petal-body" className="aspect-[4/5] min-w-0 flex-[1_1_260px] rounded-2xl" />
        </div>
        <PillBar logo={{ letter: 'L', color: '#2A1745' }} name={lapets.brand} subtitle={lapets.site} cta={lapets.cta} barClass="bg-petal-deep" ctaClass="bg-petal-ink text-white" nameClass="text-petal-ink" />
      </article>

      {/* Mirrored split card: image left, text right */}
      <article className="flex flex-col gap-9 rounded-card bg-white px-6 pb-10 pt-16 shadow-card sm:px-14">
        <div className="flex flex-wrap-reverse items-center gap-10">
          <Media src={splitCase.image} label={splitCase.imageLabel} className="aspect-square min-w-0 flex-[1_1_320px] rounded-2xl" />
          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-[22px]">
            <span className="font-wide text-lg font-extrabold">{splitCase.brand}</span>
            <h2 className="font-wide text-[clamp(28px,3.4vw,40px)] font-extrabold leading-[1.1]">{splitCase.title}</h2>
            <p className="text-sm leading-[1.7] text-body">{splitCase.text}</p>
          </div>
        </div>
        <PillBar logo={splitCase.logo} name={splitCase.brand} subtitle={splitCase.subtitle} stats={splitCase.stats} cta={splitCase.cta} />
      </article>

      {/* 2x2 grid of colored cards */}
      <div id="servicos" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {gridCards.map((c) => {
          const t = gridThemes[c.theme];
          return (
            <article key={c.title} className={`flex flex-col items-center gap-4 overflow-hidden rounded-card px-9 pt-11 text-center ${t.card}`}>
              <span className={`text-[13px] ${t.sub}`}>{c.eyebrow}</span>
              <h3 className="font-wide text-[30px] font-extrabold leading-[1.1]">{c.title}</h3>
              <p className={`max-w-[340px] text-sm leading-relaxed ${t.sub}`}>{c.text}</p>
              <a href={c.cta.href} className={`btn ${t.cta}`}>
                {c.cta.label} →
              </a>
              <Media src={c.image} label={c.imageLabel} tone={t.slot} textTone={t.slotText} className="mt-4 aspect-[4/3] w-full rounded-t-2xl" />
            </article>
          );
        })}
      </div>
    </section>
  );
}
