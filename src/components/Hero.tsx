import Image from 'next/image';
import { hero } from '@/content/site';

export default function Hero() {
  return (
    <section id="topo" className="flex flex-col items-center px-3 pt-[clamp(36px,4vw,68px)] text-center">
      <h1 className="font-wide text-[7.4vw] sm:text-[clamp(42px,4.95vw,68px)] font-bold leading-[1.06] tracking-[-0.025em]">
        {hero.title.map(line => <span className="block" key={line}>{line}</span>)}
      </h1>
      <p className="mt-5 text-[clamp(13px,1.55vw,21px)] font-medium tracking-tight sm:mt-5">{hero.subtitle}</p>
      <a href="#cases" className="mt-3 inline-flex items-center gap-2 py-2 text-sm font-semibold text-brand hover:underline">
        Conheça nossos projetos <span aria-hidden="true">↓</span>
      </a>
      <Image
        src={hero.image}
        alt={hero.imageLabel}
        width={1374}
        height={1145}
        priority
        quality={92}
        sizes="(max-width: 640px) 84vw, 560px"
        className="mt-[clamp(16px,1.8vw,30px)] h-auto w-[min(84vw,52vh,560px)] translate-x-[4%]"
      />
    </section>
  );
}
