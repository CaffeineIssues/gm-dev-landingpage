import { nav } from '@/content/site';

export default function Nav() {
  return (
    <header className="pointer-events-none sticky top-0 z-50 flex justify-center px-2 pt-4 sm:pt-7">
      <nav aria-label="Principal" className="pointer-events-auto flex items-center rounded-full border border-black/5 bg-white/95 p-1.5 text-[11px] font-semibold tracking-tight shadow-pill backdrop-blur-md sm:gap-1 sm:p-2 sm:text-[13px]">
        {nav.map(({ label, href }) => (
          <a key={href} href={href} className="rounded-full px-[1.65vw] py-3 transition-colors hover:bg-mist sm:px-4 sm:py-3">
            {href === '#topo' ? (
              <span className="font-wide font-extrabold"><span className="sm:hidden">GM</span><span className="hidden sm:inline">{label}</span></span>
            ) : label}
          </a>
        ))}
      </nav>
    </header>
  );
}
