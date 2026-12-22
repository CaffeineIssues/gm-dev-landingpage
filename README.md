# GM Desenvolvimento — site institucional

Next.js 13 + Tailwind CSS. Página única em português.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

- Textos e projetos: `src/content/site.ts`
- Componentes: `src/components/`
- Imagens: `public/images/` (prompts em `reference/IMAGE_PROMPTS.md`)
- Especificação e screenshots para outro dev ou modelo: `reference/`

## Publicação e métricas

Defina `SITE_URL` antes do build caso o domínio público seja diferente de `https://gmdesenvolvimento.com.br/`. A URL alimenta o endereço canônico, o Open Graph e os dados estruturados.

Para contar cliques, filtre os logs do servidor de produção por `whatsapp_form` (formulário), `whatsapp_link` (link direto) e `whatsapp_reopen` (nova tentativa). O campo `source` identifica o último projeto que levou ao formulário, o rodapé ou o acesso direto. O evento não inclui os campos do formulário. A contagem mede intenção de contato, sem confirmar o envio pelo WhatsApp. A retenção depende da hospedagem.
