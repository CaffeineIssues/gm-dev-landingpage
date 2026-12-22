'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import Icon from './Icon';

const sites = [
  { name: 'JULIPET 24 horas', brand: 'JuliPet', domain: 'julipet24horas.com.br', screenshot: 'julipet.jpg' },
  { name: 'SS&B Construtora', brand: 'SS&B', domain: 'ssbconstrutora.com.br', screenshot: 'ssb.jpg' },
  { name: 'SINCONPE/CE', domain: 'sinconpece.com.br', screenshot: 'sinconpe.jpg' },
  { name: 'Protege Express', domain: 'protegeexpress.com.br', screenshot: 'protege.jpg' },
];

export default function SiteShowcase() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const rotating = playing && !hovered && !focused;
  const current = sites[index];

  useEffect(() => {
    function selectSite(event: Event) {
      const target = sites.findIndex(site => (site.brand ?? site.name) === (event as CustomEvent).detail);
      if (target < 0) return;
      setIndex(target);
      setPlaying(false);
    }
    window.addEventListener('preview-site', selectSite);
    return () => window.removeEventListener('preview-site', selectSite);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPlaying(!reduced.matches);
    sync();
    reduced.addEventListener('change', sync);
    return () => reduced.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % sites.length), 5000);
    return () => window.clearTimeout(timer);
  }, [index, rotating]);

  function move(step: number) {
    setIndex(i => (i + step + sites.length) % sites.length);
  }

  return (
    <div role="group" aria-label="Prévia dos sites institucionais" className="mt-auto w-full max-w-[480px] pb-6"
      onPointerEnter={event => setHovered(event.pointerType === 'mouse')}
      onPointerLeave={() => setHovered(false)}
      onFocus={event => setFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}>
      <a href={`https://${current.domain}/`} target="_blank" rel="noopener noreferrer"
        aria-label={`Visitar ${current.name} em nova aba`}
        className="block overflow-hidden rounded-xl bg-white shadow-[0_12px_30px_-10px_#17182b38]">
        <div className="flex items-center justify-between gap-2 px-3 py-2">
          <span aria-hidden="true" className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff6259]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffbc30]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#27c740]" />
          </span>
          <span className="w-3/5 rounded-md bg-mist py-1 text-[10px] font-medium text-body">{current.domain}</span>
          <Icon name="arrowUpRight" size={16} className="mr-2 text-brand" />
        </div>
        <div className="grid">
          {sites.map(site => (
            <Image
              key={site.domain}
              src={`/images/cases/sites/${site.screenshot}`}
              alt=""
              width={1265}
              height={712}
              unoptimized
              className={`col-start-1 row-start-1 h-auto w-full motion-safe:transition-opacity motion-safe:duration-500 ${site === current ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
      </a>
      <div className="mt-4 flex items-center justify-center gap-1 sm:gap-3">
        <button type="button" onClick={() => move(-1)} aria-label="Site anterior"
          className="h-11 w-11 rounded-full text-xl hover:bg-white">←</button>
        <span aria-live={rotating ? 'off' : 'polite'} aria-atomic="true" className="w-40 text-[13px] font-semibold">
          {current.name}
          <span className="sr-only"> ({index + 1} de {sites.length})</span>
        </span>
        <button type="button" onClick={() => move(1)} aria-label="Próximo site"
          className="h-11 w-11 rounded-full text-xl hover:bg-white">→</button>
        <button type="button" onClick={() => setPlaying(value => !value)}
          aria-label={playing ? 'Pausar apresentação' : 'Reproduzir apresentação'}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={playing ? 'M3 2h3v12H3zM10 2h3v12h-3z' : 'M3 1l11 7-11 7z'} />
          </svg>
        </button>
      </div>
    </div>
  );
}
