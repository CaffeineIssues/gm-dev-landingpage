'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { PhoneStatusBar } from './AndroidBars';

type Props = { history: string; routeMap: string; label: string };

// Leaflet container pixels in the 380 × 300 Meireles viewport.
const route = 'M32 228 L57 155 149 184 193 199 285 228 299 182 313 139 258 146 211 151 228 93 350 76';

export default function RastreioDemo({ history, routeMap, label }: Props) {
  const trail = useRef<SVGGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const marker = useRef<SVGGElement>(null);

  useEffect(() => {
    const path = line.current!;
    const track = trail.current!;
    const dot = marker.current!;
    const length = path.getTotalLength();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame: number;
    let start = performance.now();

    function draw(now: number) {
      const elapsed = (now - start) % 9000;
      const distance = length * Math.min(1, Math.max(0, (elapsed - 450) / 7200));
      const point = path.getPointAtLength(distance);
      // Stop the rounded stroke inside the marker's white rim.
      track.style.strokeDashoffset = String(length - Math.max(0, distance - 10));
      dot.setAttribute('transform', `translate(${point.x} ${point.y})`);
      const opacity = String(Math.min(1, elapsed / 450, (9000 - elapsed) / 540));
      track.style.opacity = dot.style.opacity = opacity;
      frame = requestAnimationFrame(draw);
    }

    function play() {
      cancelAnimationFrame(frame);
      track.style.strokeDasharray = String(length);
      track.style.strokeDashoffset = '0';
      track.style.opacity = '1';
      dot.style.opacity = '0';
      if (reduced.matches) return;
      start = performance.now();
      draw(start);
    }

    play();
    reduced.addEventListener('change', play);
    return () => {
      cancelAnimationFrame(frame);
      reduced.removeEventListener('change', play);
    };
  }, []);

  return (
    <a href={history} target="_blank" rel="noopener noreferrer"
      aria-label={`Ampliar: ${label}`}
      className="mt-auto block aspect-[412/606] w-4/5 max-w-[252px] cursor-zoom-in overflow-hidden rounded-t-[36px] bg-black p-[6px] shadow-[0_0_0_2px_#91979d,0_12px_36px_#0005]">
      <div className="overflow-hidden rounded-t-[30px] bg-white">
        <PhoneStatusBar />
        <div className="relative">
          <Image src={routeMap} alt={label} width={1236} height={2520} unoptimized />
          <svg viewBox="0 0 412 840" aria-hidden="true" className="absolute inset-0 w-full">
            <g transform="translate(16 165)">
              <g fill="none" strokeLinecap="round" strokeLinejoin="round" ref={trail}>
                <path ref={line} d={route} stroke="white" strokeWidth="9" />
                <path d={route} stroke="#066df8" strokeWidth="5.5" />
              </g>
              <g ref={marker} opacity="0">
                <circle r="17" fill="#ff9500" opacity=".28" />
                <circle r="10" fill="#ff9500" stroke="white" strokeWidth="3" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </a>
  );
}
