'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { splitCase } from '@/content/site';
import DrillingPreview from './DrillingPreview';
import { AndroidNavigation, PhoneStatusBar } from './AndroidBars';

type Screen = (typeof splitCase.screens)[number];

function Capture({ src, alt, crop }: Screen) {
  // Keep the same phone aspect ratio for the map and the tighter technical card.
  const height = crop.width * 874 / 402;
  // Inset the clip to prevent sampling the dark desktop border at fractional scales.
  return (
    <span className="relative block aspect-[402/874] overflow-hidden [clip-path:inset(2px_1px)]">
      <Image
        src={src} alt={alt} width={693} height={903} unoptimized
        className="absolute max-w-none"
        style={{
          width: `${100 * 693 / crop.width}%`,
          left: `${-100 * crop.x / crop.width}%`,
          top: `${-100 * crop.y / height}%`,
        }}
      />
    </span>
  );
}

function DrillingPhone(screen: Screen) {
  const viewer = useRef<HTMLDialogElement>(null);
  return (
    <div className="cdconnect-phone">
      <button
        type="button"
        aria-label={`Ampliar: ${screen.alt}`}
        aria-haspopup="dialog"
        className="cdconnect-glass block w-full cursor-zoom-in"
        onClick={() => viewer.current?.showModal()}
      >
        <PhoneStatusBar />
        <DrillingPreview {...screen} />
        <AndroidNavigation />
      </button>
      <dialog
        ref={viewer}
        aria-label={screen.alt}
        className="m-auto max-h-[94dvh] w-[402px] max-w-[96vw] overflow-y-auto overscroll-contain rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-black/70"
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current?.close();
        }}
      >
        <form method="dialog" className="sticky top-0 z-10 flex justify-end border-b bg-white">
          <button className="px-4 py-3 text-sm font-semibold">Fechar ×</button>
        </form>
        <Capture {...screen} />
      </dialog>
    </div>
  );
}

export default function DrillingScreens() {
  return (
    <div className="cdconnect-devices flex w-full max-w-[560px] justify-between lg:w-[57%]">
      {splitCase.screens.map(screen => <DrillingPhone key={screen.src} {...screen} />)}
    </div>
  );
}
