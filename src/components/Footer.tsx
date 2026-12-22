import Image from 'next/image';
import { company, contact, footer, nav, services } from '@/content/site';

function Column({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-[1_1_160px] flex-col gap-3.5">
      <h3 className="mb-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#8A8A96]">{title}</h3>
      {items.map((i) => (
        <a key={i.label} href={i.href} className="break-words text-sm text-[#D4D4DC] hover:text-white">
          {i.label}
        </a>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-night text-white">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-16 px-6 pt-[88px]">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-[#26262C] pb-12">
          <h2 className="font-wide max-w-[560px] text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.05]">{footer.title}</h2>
          <div className="flex flex-wrap gap-3">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-white text-ink">
              {footer.whatsapp} →
            </a>
            <a href={`mailto:${contact.email}`} className="btn border border-[#3A3A44] text-white">
              {footer.email}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-10 gap-y-12">
          <div className="flex flex-[2_1_260px] flex-col gap-[18px]">
            <a href="#topo" className="-ml-1.5 self-start transition-opacity hover:opacity-80">
              <Image
                src="/logo/white.png"
                alt={company.name}
                width={2083}
                height={1271}
                sizes="(min-width: 640px) 144px, 128px"
                className="h-auto w-32 sm:w-36"
              />
            </a>
            <p className="max-w-[300px] text-sm leading-[1.7] text-[#B4B4BE]">{footer.description}</p>
          </div>
          <Column title={footer.navigation} items={nav.slice(1).map((n) => ({ label: n.href === '#contato' ? footer.contact : n.label, href: n.href }))} />
          <Column title={footer.services} items={services} />
          <Column
            title={footer.contact}
            items={[
              { label: 'WhatsApp', href: contact.whatsapp },
              { label: contact.email, href: `mailto:${contact.email}` },
              { label: 'GitHub', href: contact.github },
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#26262C] py-7 text-[13px] text-[#8A8A96]">
          <span>
            © {new Date().getFullYear()} {company.legalName} · {company.city}
          </span>
          <a href="#topo" className="text-[#D4D4DC] hover:text-white">
            {footer.back} ↑
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="font-wide whitespace-nowrap px-2 pb-6 pt-2 text-center text-[clamp(18px,5.3vw,86px)] font-extrabold leading-none text-[#787883]">
        {company.name.toUpperCase()}
      </div>
    </footer>
  );
}
