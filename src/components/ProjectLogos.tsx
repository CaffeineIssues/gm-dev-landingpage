'use client';

import Image from 'next/image';
import { useState } from 'react';

const brands = [
  ['DeoVita', 'deovita.png', 'deovita'],
  ['Listados', 'listados.png', 'ldesk'],
  ['Caldo de Bila', 'projects/caldo.png', 'https://www.instagram.com/caldodebilaoficial/'],
  ['JuliPet', 'projects/julipet.webp', 'sites'],
  ['Rastreio Car', 'rastreiocar.svg', 'rastreiocar'],
  ['SINCONPE/CE', 'projects/sinconpe.png', 'sites'],
  ['LaPets', 'lapets.svg', 'lapets'],
  ['SS&B', 'projects/ssb.png', 'sites'],
  ['Protege Express', 'projects/protege.png', 'sites'],
];

export default function ProjectLogos() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-label="Marcas dos projetos" className="mx-auto flex max-w-[1120px] items-center gap-2 px-4 py-6 sm:py-9">
      <div className="logo-window min-w-0 overflow-hidden">
        <div className="logo-track flex w-max" style={{ animationPlayState: paused ? 'paused' : undefined }}>
          {[false, true].map(copy => (
            <div key={String(copy)} aria-hidden={copy} className="flex">
              {brands.map(([name, file, id]) => (
                <a key={name} href={id.startsWith('https://') ? id : '#' + id}
                  {...(id.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  onClick={() => {
                    if (id === 'sites') window.dispatchEvent(new CustomEvent('preview-site', { detail: name }));
                  }} tabIndex={copy ? -1 : 0}
                  className="relative mx-5 h-12 w-24 opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0 focus:grayscale-0 sm:mx-8 sm:w-28">
                  <Image alt={name} src={'/logo/' + file} fill sizes="112px" className={name === 'Caldo de Bila' ? 'scale-150 object-contain' : 'object-contain'} />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted hover:bg-mist motion-reduce:hidden"
        aria-label={paused ? 'Animar marcas' : 'Pausar marcas'}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M3 1l11 7-11 7z' : 'M3 2h3v12H3zM10 2h3v12h-3z'} />
        </svg>
      </button>
    </section>
  );
}
