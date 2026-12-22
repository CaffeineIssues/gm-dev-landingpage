'use client';

import { useState, type FormEvent } from 'react';
import { contact, formCopy } from '@/content/site';
import { trackWhatsApp } from './PageEffects';
import Icon from './Icon';

const socials = [
  { name: 'whatsapp', label: 'WhatsApp', href: contact.whatsapp },
  { name: 'github', label: 'GitHub', href: contact.github },
] as const;

const field = 'w-full rounded-md border border-[#888892] bg-white px-[18px] py-4 text-base sm:text-sm outline-none placeholder:text-muted focus:border-ink';

/**
 * No backend yet: submitting opens WhatsApp with the message filled in.
 * To receive it by e-mail instead, point the form at Formspree, Resend or an API route.
 */
export default function Contact() {
  const [link, setLink] = useState('');

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = formCopy.message(data);
    const url = `${contact.whatsapp}?text=${encodeURIComponent(text)}`;
    setLink(url);
    trackWhatsApp('whatsapp_form');
    window.open(url, '_blank', 'noopener,noreferrer');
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
          {formCopy.title}
          <br />
          {formCopy.invitation}
        </h2>
        <form onChange={() => setLink('')} onSubmit={onSubmit} className="flex w-full flex-col gap-[18px]">
          <div className="flex flex-wrap gap-4">
            <label className="flex flex-[1_1_200px] flex-col gap-2 text-xs">
              {formCopy.name}
              <input name="nome" autoComplete="name" required placeholder={formCopy.nameHint} className={field} />
            </label>
            <label className="flex flex-[1_1_200px] flex-col gap-2 text-xs">
              {formCopy.email}
              <input name="email" autoComplete="email" type="email" placeholder={formCopy.emailHint} className={field} />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-xs">
            {formCopy.project}
            <textarea name="mensagem" required rows={5} placeholder={formCopy.projectHint} className={`${field} resize-y`} />
          </label>
          <button type="submit" className="btn self-start bg-ink px-[30px] text-white">
            {formCopy.submit}
          </button>
          {link && <p role="status" className="text-sm text-muted">{formCopy.confirm} <a className="underline" href={link} target="_blank" rel="noopener noreferrer">{formCopy.reopen}</a></p>}
        </form>
      </div>
    </section>
  );
}
