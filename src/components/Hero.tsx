import Image from 'next/image';
import { hero } from '@/content/site';

export default function Hero() {
  return (
    <section id="topo" className="flex flex-col items-center px-3 pt-[clamp(64px,8vw,122px)] text-center">
      <h1 className="font-wide text-[7.4vw] sm:text-[clamp(42px,4.95vw,68px)] font-bold leading-[1.06] tracking-[-0.025em]">
        {hero.title.map(line => <span className="block" key={line}>{line}</span>)}
      </h1>
      <p className="mt-5 text-[clamp(13px,1.55vw,21px)] font-medium tracking-tight sm:mt-7">{hero.subtitle}</p>
      <Image
        src={hero.image}
        alt={hero.imageLabel}
        width={1374}
        height={1145}
        priority
        quality={92}
        sizes="(max-width: 640px) 84vw, 560px"
        className="mt-[clamp(36px,3.5vw,56px)] h-auto w-[min(84vw,52vh,560px)] translate-x-[4%]"
      />
    </section>
  );
}
