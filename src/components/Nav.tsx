'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { nav } from '@/content/site';
import Icon from './Icon';

const home = nav[0];
const links = nav.slice(1, -1);
const contact = nav[nav.length - 1];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const syncHeader = () => setScrolled(window.scrollY > 12);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
    return () => window.removeEventListener('scroll', syncHeader);
  }, []);

  return (
    <header className={`sticky top-0 z-50 motion-safe:transition-colors ${scrolled ? 'bg-white/90 backdrop-blur-md' : 'bg-transparent'}`}>
      <nav
        aria-label="Principal"
        className="relative mx-auto grid max-w-[1220px] grid-cols-[1fr_auto_auto] items-center gap-2 px-4 py-3 text-[13px] font-semibold tracking-tight sm:px-7 sm:py-4 md:grid-cols-[1fr_auto_1fr] lg:px-16"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (open && event.key === 'Escape') {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <a href={home.href} aria-label={home.label} onClick={() => setOpen(false)}
          className="flex w-[84px] flex-col items-center justify-self-start gap-0.5 rounded-sm transition-opacity hover:opacity-75 sm:w-[100px]">
          <span className="block aspect-[2083/1070] w-full overflow-hidden">
            <Image
              src="/logo/white.png"
              alt=""
              width={2083}
              height={1271}
              priority
              sizes="(min-width: 640px) 100px, 84px"
              className="h-auto w-full [filter:invert(1)_hue-rotate(180deg)_saturate(2)_brightness(0.75)]"
            />
          </span>
          {/* The visible mark spans 4.7% to 95% of the PNG width. */}
          <svg viewBox="0 0 100 10" className="w-full fill-current font-display font-bold" aria-hidden="true">
            <text x="5" y="8" fontSize="8.5" textLength="89.5" lengthAdjust="spacingAndGlyphs">
              DESENVOLVIMENTO
            </text>
          </svg>
        </a>
        <button
          ref={toggle}
          type="button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
          className="col-start-3 row-start-1 grid h-11 w-11 place-items-center rounded-full border border-line bg-white hover:bg-mist md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? 'M5 5l14 14M19 5 5 19' : 'M3 8h18M3 16h18'} />
          </svg>
        </button>
        <div
          id="nav-links"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-4 top-full flex-col rounded-card border border-black/5 bg-white p-1.5 shadow-pill md:static md:flex md:flex-row md:gap-1 md:rounded-full motion-safe:transition-[background-color,border-color,box-shadow] motion-safe:duration-200 ${scrolled ? 'md:border-transparent md:bg-transparent md:shadow-none' : ''}`}
        >
          {links.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-full px-5 py-3 transition-colors hover:bg-mist hover:text-brand">
              {label}
            </a>
          ))}
        </div>
        <a href={contact.href} onClick={() => setOpen(false)}
          className="inline-flex h-11 items-center justify-self-end gap-2 rounded-full bg-brand px-4 font-bold text-white transition-colors hover:bg-petal-ink sm:h-12 sm:gap-3 sm:px-6">
          {contact.label}
          <Icon name="arrowUpRight" size={17} />
        </a>
      </nav>
    </header>
  );
}
