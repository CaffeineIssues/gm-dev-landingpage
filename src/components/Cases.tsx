import ProjectDetails from './ProjectDetails';
import SiteShowcase from './SiteShowcase';
import LDeskLaptop from './LDeskLaptop';
import LaPetsInbox from './LaPetsInbox';
import DrillingScreens from './DrillingScreens';
import RastreioDemo from './RastreioDemo';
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
      <article id={f.id} className="flex flex-col items-center gap-[22px] rounded-card bg-white px-6 pb-10 pt-14 sm:pt-24 text-center sm:px-10">
        <Image src={f.logo} width={1920} height={609} alt={f.brand} className="h-12 w-auto" unoptimized />
        <h2 className="font-wide max-w-[630px] text-[clamp(30px,4.6vw,62px)] font-bold tracking-[-0.035em] [text-wrap:balance] leading-[1.08]">{f.title}</h2>
        <p className="max-w-[530px] text-[15px] leading-[1.65] sm:text-base text-body">{f.text}</p>
        <svg viewBox="0 0 750 320" className="my-2 w-full max-w-[710px]" role="img" aria-label={f.imageLabel}>
          <defs>
            <filter id="screen-detail" colorInterpolationFilters="sRGB">
              <feConvolveMatrix order="3" kernelMatrix="0 -.24 0 -.24 1.96 -.24 0 -.24 0" />
              <feComponentTransfer>
                <feFuncR type="linear" slope="1.23" intercept="-.055" />
                <feFuncG type="linear" slope="1.24" intercept="-.055" />
                <feFuncB type="linear" slope="1.14" intercept="-.055" />
              </feComponentTransfer>
            </filter>
          </defs>
          {/* Raise the viewing angle of the glass while keeping the rail at its original depth. */}
          <svg width="750" height="230" viewBox="0 66 750 88" preserveAspectRatio="none">
            <image href={f.device} width="750" height="250" />
            <foreignObject width="750" height="250">
              <div className="deovita-display">
                <Image src={f.image} alt="" width={820} height={460} unoptimized />
              </div>
            </foreignObject>
          </svg>
          <svg y="230" width="750" height="90" viewBox="0 154 750 90">
            <image href={f.device} width="750" height="250" />
          </svg>
        </svg>
        <PillBar logo={f.logo} logoViewBox="0 0 506 506" name={f.brand} subtitle={f.subtitle} stats={f.stats} action={<ProjectDetails id="deovita" featured />} />
      </article>

      {/* Full-color service card */}
      <article id="resgate" className="flex flex-col items-center gap-[22px] overflow-hidden rounded-card bg-brand px-6 pt-14 sm:pt-24 text-center text-white sm:px-10">
        <span className="text-[13px] text-brand-light">{rescueCard.eyebrow}</span>
        <h2 className="font-wide max-w-[720px] text-[clamp(30px,4.6vw,62px)] font-bold tracking-[-0.035em] [text-wrap:balance] leading-[1.08]">{rescueCard.title}</h2>
        <p className="max-w-[510px] text-[15px] leading-[1.65] sm:text-base text-brand-light">{rescueCard.text}</p>
        <a href={rescueCard.cta.href} className="btn bg-white/20 text-white">
          {rescueCard.cta.label} →
        </a>
        <div className="relative w-[calc(100%+3rem)] min-w-[490px] sm:w-[calc(100%+5rem)]">
          <Image src={rescueCard.image} alt={rescueCard.imageLabel} width={320} height={128}
            unoptimized className="block w-full [image-rendering:pixelated]" />
          <svg viewBox="0 0 320 128" aria-hidden="true" shapeRendering="crispEdges"
            className="pointer-events-none absolute inset-0 w-full">
            <defs>
              <path id="rescue-bubble" d="M3 0H23V2H25V4H26V18H24V20H15V23H13V25H11V20H2V18H0V3H2V1H3Z"
                fill="#fffaf1" stroke="#372560" strokeWidth="2" />
            </defs>
            <g transform="translate(132 51)">
              <g className="rescue-hint">
                <use href="#rescue-bubble" />
                <path d="M8 6L4 10L8 14M18 6L22 10L18 14M15 4L11 16" strokeWidth="2" fill="none" stroke="#5428bd" />
              </g>
            </g>
            <g transform="translate(161 47)">
              <g className="rescue-hint [animation-delay:-1.5s]">
                <use href="#rescue-bubble" />
                <path d="M6 10L11 15L20 5" stroke="#009c76" strokeWidth="4" fill="none" />
              </g>
            </g>
          </svg>
        </div>
      </article>

      {/* Split card: text left, phone right */}
      <article id="lapets" className="flex flex-col overflow-hidden rounded-card bg-petal px-5 pb-6 pt-12 text-petal-ink sm:px-12 sm:pb-12 sm:pt-20">
        <div className="grid items-center gap-8 sm:px-5 md:grid-cols-[1.15fr_1fr]">
          <div className="flex min-w-0 md:pb-10 flex-col gap-[22px]">
            <Image src={lapets.wordmark} width={872} height={240} alt={lapets.brand} className="h-[30px] w-auto self-start" unoptimized />
            <h2 className="font-wide text-[clamp(30px,4.5vw,60px)] font-bold tracking-[-0.035em] [text-wrap:balance] leading-[1.08]">{lapets.title}</h2>
            <p className="text-[15px] leading-[1.65] sm:text-base text-petal-body">{lapets.text}</p>
            <ProjectDetails id="lapets" />
          </div>
          <LaPetsInbox />
        </div>
        <PillBar logo={lapets.logo} name={lapets.brand} subtitle={lapets.site} cta={lapets.cta} barClass="bg-petal-deep" ctaClass="bg-petal-ink text-white" nameClass="text-petal-ink" />
      </article>

      {/* Mirrored split card: image left, text right */}
      <article id="cdconnect" className="flex flex-col gap-9 rounded-card bg-white px-5 pb-6 pt-12 sm:px-12 sm:pb-12 sm:pt-20">
        <div className="flex flex-col-reverse items-center gap-10 lg:flex-row lg:gap-14">
          <DrillingScreens />
          <div className="flex min-w-0 md:flex-1 flex-col gap-[22px]">
            <span className="font-wide flex items-center gap-3 text-lg font-extrabold">
              <Image src={splitCase.logo} width={467} height={600} alt="" className="h-9 w-auto" unoptimized />
              {splitCase.brand}
            </span>
            <h2 className="font-wide text-[clamp(30px,4.25vw,58px)] font-bold tracking-[-0.035em] [text-wrap:balance] leading-[1.1]">{splitCase.title}</h2>
            <p className="text-[15px] leading-[1.65] sm:text-base text-body">{splitCase.text}</p>
            <ProjectDetails id="cdconnect" />
          </div>
        </div>
        <PillBar logo={splitCase.logo} name={splitCase.brand} subtitle={splitCase.subtitle} cta={splitCase.cta} />
      </article>

      {/* 2x2 grid of colored cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {gridCards.map((c) => {
          const t = gridThemes[c.theme];
          return (
            <article id={c.id} key={c.id} className={`flex flex-col items-center gap-4 overflow-hidden rounded-card px-5 pb-0 pt-12 sm:px-10 sm:pt-16 text-center ${t.card}`}>
              {c.clientLogo ? (
                <Image src={c.clientLogo} alt={c.eyebrow} width={4163} height={1496}
                  sizes="130px" className="h-auto w-[130px]" />
              ) : (
                <span className={`text-[13px] ${t.sub}`}>{c.eyebrow}</span>
              )}
              <h3 className="mx-auto flex w-full justify-center font-wide text-[clamp(28px,3vw,40px)] font-bold tracking-[-0.035em] [text-wrap:balance] leading-[1.1]">
                {c.logo ? (
                  <Image {...c.logo} alt={c.title} className="h-auto w-[196px] sm:w-[220px]" unoptimized />
                ) : c.integrationLogos ? (
                  <span className="flex w-full max-w-[386px] items-center justify-center gap-[4%]">
                    <span className="sr-only">{c.title}</span>
                    {/* Frame the wordmark within the original square portfolio asset. */}
                    <svg viewBox="62 187 320 76" className="w-[47%] brightness-0 invert" aria-hidden="true">
                      <image href={c.integrationLogos.infinity} width="447" height="447" />
                    </svg>
                    <span aria-hidden="true" className="text-xl font-medium">+</span>
                    <Image src={c.integrationLogos.iqvia} alt="" width={178} height={32}
                      className="h-auto w-[39%]" unoptimized />
                  </span>
                ) : c.title}
              </h3>
              <p className={`max-w-[360px] text-[15px] leading-relaxed ${t.sub}`}>{c.text}</p>
              <div className="mb-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 [&>button]:self-center">
                <a href={c.cta.href} className={`btn ${t.cta}`}>{c.cta.label} →</a>
                <ProjectDetails id={c.id} />
              </div>
              {c.id === 'sites' ? (
                <SiteShowcase />
              ) : c.routeMap ? (
                <RastreioDemo history={c.image} routeMap={c.routeMap} label={c.imageLabel} />
              ) : c.laptop ? (
                <LDeskLaptop screen={c.image} label={c.imageLabel} />
              ) : c.integrationLogos ? (
                <Image src={c.image} alt={c.imageLabel} width={960} height={476} unoptimized
                  className="my-auto h-auto w-full pb-10" />
              ) : (
                <Media src={c.image} label={c.imageLabel} className="mt-auto aspect-[4/3] w-4/5 max-w-[340px] translate-y-[12%]" />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
