import { services } from '@/content/site';

export default function Services() {
  return (
    <section id="servicos" className="mx-auto grid max-w-[1100px] gap-10 px-7 py-20 md:grid-cols-[.9fr_1.1fr] md:gap-16 md:py-28">
      <div>
        <p className="mb-4 text-sm font-semibold text-brand">Serviços</p>
        <h2 className="font-wide max-w-sm text-[clamp(36px,4vw,52px)] font-bold leading-[1.06] tracking-tight">Como podemos ajudar?</h2>
        <div id="sobre" className="mt-10 max-w-sm">
          <h3 className="font-wide text-xl font-bold">Sou o Gabriel, fundador da GM.</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-body">
            Sou desenvolvedor autodidata de Fortaleza. Trabalho com sistemas web, aplicativos e APIs. Na GM, começo cada projeto entendendo como a equipe trabalha e onde o software precisa melhorar.
          </p>
          <a href="https://www.linkedin.com/in/gmdoas-dev/" target="_blank" rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-semibold text-brand hover:underline">Meu LinkedIn ↗</a>
        </div>
      </div>
      <div className="border-t border-line">
        {services.map((service, index) => (
          <details key={service.label} open={index === 0} className="group border-b border-line">
            <summary className="font-wide flex cursor-pointer list-none items-center justify-between gap-3 py-6 text-xl font-bold tracking-tight hover:text-brand sm:text-2xl [&::-webkit-details-marker]:hidden">
              {service.label}
              <span aria-hidden="true" className="text-2xl font-normal text-brand transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-md text-[15px] leading-relaxed text-body">{service.text}</p>
            <a href={service.href} className="mb-6 mt-4 inline-block text-sm font-semibold text-brand hover:underline">{service.example} ↗</a>
          </details>
        ))}
      </div>
    </section>
  );
}
