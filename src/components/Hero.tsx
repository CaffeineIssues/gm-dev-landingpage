import { hero } from '@/content/site';
import Media from './Media';

export default function Hero() {
  return (
    <section id="topo" className="mx-auto flex max-w-[1000px] flex-col items-center gap-6 px-6 pt-24 text-center">
      <h1 className="font-wide max-w-[900px] text-[clamp(26px,7vw,58px)] sm:text-[clamp(36px,4.6vw,58px)] font-extrabold leading-[1.08]">{hero.title}</h1>
      <p className="text-lg leading-relaxed text-body">{hero.subtitle}</p>
      <Media src={hero.image} label={hero.imageLabel} priority tone="bg-[#F1F1F3]" className="mt-6 aspect-[6/5] w-full max-w-[560px]" fit="cover" />
    </section>
  );
}
