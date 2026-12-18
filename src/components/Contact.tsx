'use client';

import { useState, type FormEvent } from 'react';
import { contact } from '@/content/site';
import Icon from './Icon';

const socials = [
  { name: 'whatsapp', label: 'WhatsApp', href: contact.whatsapp },
  { name: 'linkedin', label: 'LinkedIn', href: contact.linkedin },
  { name: 'github', label: 'GitHub', href: contact.github },
  { name: 'instagram', label: 'Instagram', href: contact.instagram },
] as const;

const field = 'w-full rounded-md border border-[#E2E2E6] bg-white px-[18px] py-4 text-sm outline-none placeholder:text-[#8A8A94] focus:border-ink';

/**
 * No backend yet: submitting opens WhatsApp with the message filled in.
 * To receive it by e-mail instead, point the form at Formspree, Resend or an API route.
 */
export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `Olá! Sou ${data.get('nome')} (${data.get('email')}).\n\n${data.get('mensagem')}`;
    window.open(`${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setSent(true);
  }

  return (
    <section id="contato" className="bg-mist">
      <div className="mx-auto flex max-w-[560px] flex-col items-center gap-10 px-6 pb-24 pt-[88px]">
        <div className="flex gap-3.5">
          {socials.map((s) => (
            <a key={s.name} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white hover:opacity-85">
              <Icon name={s.name} size={18} />
            </a>
          ))}
        </div>
        <h2 className="font-wide text-center text-[30px] font-extrabold leading-[1.15]">
          Seu projeto travou?
          <br />
          Conta pra gente
        </h2>
        <form onSubmit={onSubmit} className="flex w-full flex-col gap-[18px]">
          <div className="flex flex-wrap gap-4">
            <label className="flex flex-[1_1_200px] flex-col gap-2 text-xs">
              Nome
              <input name="nome" required placeholder="Seu nome" className={field} />
            </label>
            <label className="flex flex-[1_1_200px] flex-col gap-2 text-xs">
              E-mail
              <input name="email" type="email" required placeholder="voce@empresa.com" className={field} />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-xs">
            Sobre o projeto
            <textarea name="mensagem" required rows={5} placeholder="O que você tem hoje e onde travou" className={`${field} resize-y`} />
          </label>
          <button type="submit" className="btn self-start bg-ink px-[30px] text-white">
            Enviar
          </button>
          {sent && <p role="status" className="text-sm text-muted">Abrimos o WhatsApp com a sua mensagem. É só enviar por lá.</p>}
        </form>
      </div>
    </section>
  );
}
