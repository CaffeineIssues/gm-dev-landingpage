import { nav } from '@/content/site';

export default function Nav() {
  return (
    <div className="sticky top-4 z-50 flex justify-center px-4 pt-7">
      <nav aria-label="Principal" className="flex flex-wrap items-center justify-center gap-1 rounded-full bg-white px-3 py-2 text-[13px] font-medium shadow-pill">
        {nav.map((item) => (
          <a key={item.href} href={item.href} className="rounded-full px-3 py-2 transition-colors sm:px-4 sm:py-3 hover:bg-mist">
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
