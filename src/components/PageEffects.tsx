'use client';

import { useEffect } from 'react';

let source = 'direto';

export function trackWhatsApp(action: 'whatsapp_form' | 'whatsapp_link' | 'whatsapp_reopen', from = source) {
  const url = '/api/events?' + new URLSearchParams({ action, source: from });
  void fetch(url, { method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer' })
    .catch(() => { /* A blocked event must not interrupt contact. */ });
}

export default function PageEffects() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a');
      if (!link) return;
      if (link.hash === '#contato') {
        source = link.closest('article')?.id || 'direto';
      }
      if (link.hostname === 'wa.me') {
        trackWhatsApp(link.search ? 'whatsapp_reopen' : 'whatsapp_link', link.closest('footer') ? 'rodape' : source);
      }
    }
    document.addEventListener('click', onClick);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (entry.boundingClientRect.top > 0) entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll('#cases article, #servicos, #contato form').forEach(item => observer.observe(item));
    return () => {
      document.removeEventListener('click', onClick);
      observer.disconnect();
    };
  }, []);

  return null;
}
