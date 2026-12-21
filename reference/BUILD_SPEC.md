# Build spec: GM Desenvolvimento home page (v2)

The page is already built in this repo (`src/app/page.tsx`, `src/components/`,
`src/content/site.ts`). This spec describes it so another developer or model can
extend it, rebuild it in another stack, or check their work against it. The
screenshots in `screenshots/` are the source of truth for the look.

Inspiration: a clean product-designer portfolio style (pill nav, extra-wide heavy
headlines, big rounded case cards, each in its own color). Reference:
https://www.behance.net/gallery/159150041/Jonny-Czar-Portfolio-2024
Use it for layout rhythm only. Do not copy its text, images or brands.

## Stack
- Next.js 13 (App Router), React 18, TypeScript, Tailwind CSS 3.
- Fonts via `next/font/google`: **Archivo** with the `wdth` axis (headlines, used at
  125% width, weight 700/800) and **Montserrat** (body, 400/500/600).
- No UI library, no carousel. Icons are inline SVG (`src/components/Icon.tsx`).
- All copy and project data lives in `src/content/site.ts`.

## Design tokens (`tailwind.config.ts`)
| Token | Value | Use |
|---|---|---|
| ink | #111111 | text, black buttons |
| body | #222230 | body text |
| muted | #5E5E6B | secondary text, placeholders |
| mist | #F5F5F5 | grey sections, stat bars, image slots |
| brand | #3C1D5B | purple card (kept from the old site's brand) |
| brand-light | #E9E2F5 | text on purple |
| petal / petal-deep / petal-ink | #F1E7DA / #E7D9C6 / #2A1745 | LaPets beige card |
| teal | #0F5E57 | grid card |
| rust | #C2410C | grid card |
| night | #0B0B0D | footer |
| radius card | 28px | all big cards |
| shadow card | 0 2px 40px rgba(17,17,17,.06) | white cards |
| shadow pill | 0 10px 30px rgba(17,17,17,.10) | floating nav |

Type scale: hero h1 `clamp(36px, 4.6vw, 58px)` (26px floor on phones), case titles
`clamp(30px, 4.2vw, 50px)`, grid titles 30px, small highlight titles 17px, body
14px, captions 12–13px. Headlines use `.font-wide` (Archivo, `font-stretch: 125%`).
Buttons use `.btn`: pill, 13px wide-font extrabold, 16px × 28px padding.

## Sections, top to bottom (see `screenshots/desktop-*.png`)
1. **Floating pill nav**, centered, sticky 16px from the top, white with soft
   shadow. Links: GM Desenvolvimento, Destaques, Cases, Serviços, Fale com a gente.
2. **Hero** (`#topo`): centered h1, one-line subtitle, then a large black-and-white
   founder photo (6:5, max 560px wide) that sits flush on the grey section below.
3. **Highlights** (`#destaques`, grey `#F5F5F5`): left column with a big feature
   ("Resgate de projetos", 40px, wraps to 2–3 lines), right a 3 × 2 grid of small
   items: icon, 17px wide title, 12px text, optional "Ver mais ↗" link.
4. **Cases** (`#cases`, max-width 940px, 24px gap):
   1. White centered card: brand name, big title, short text, wide device image,
      then a rounded **stat bar** (client mark, 1–2 stats with icons, black CTA).
   2. Full purple card: eyebrow, title, text, translucent CTA, illustration
      cropped by the bottom edge of the card.
   3. Beige split card (LaPets): text left, phone-in-hand right, beige stat bar
      with a purple CTA.
   4. White mirrored split card (Central Drilling Connect): image left, text right,
      stat bar.
   5. 2 × 2 grid (`#servicos`) of colored cards (teal, white, orange, grey):
      eyebrow, 30px title, text, CTA, image cropped by the bottom edge.
5. **Contact** (`#contato`, grey): 4 round social icons, 2-line title, form with
   Nome, E-mail, Sobre o projeto and a black "Enviar" pill. With no backend yet,
   submitting opens WhatsApp with the message filled in.
6. **Footer** (near-black): big "Vamos destravar o seu projeto?" with WhatsApp and
   e-mail buttons, then logo + blurb and three link columns (Navegação, Serviços,
   Contato), a bottom bar with © + CNPJ + "Voltar ao topo ↑", and a huge subtle
   "GM DESENVOLVIMENTO" wordmark across the bottom.

## Responsive
- Everything is fluid. Below 640px: nav links shrink and wrap to two rows, split
  cards stack (image under text), stat bars stack, the grid becomes one column,
  footer columns stack. See `screenshots/mobile-full.png`.

## Content still to fill (all in `src/content/site.ts`)
- Every `[BRACKETED]` value: WhatsApp number, GM e-mail, LinkedIn, Instagram,
  CNPJ, and one line each for LaPets, Central Drilling Connect, Rastreio Car,
  LDesk and the Infinity + IQVIA integration.
- All `image` fields (prompts in `IMAGE_PROMPTS.md`).
- **DeoVita** (featured case and two highlights) was an employment, not a GM
  client. Decide whether to keep it as founder experience or replace it with
  Central Drilling Connect as the featured case.
- **Do not add** SECULT work (SIPA, Mapa Cultural): the owner is an employee there.

## Acceptance checklist
- [ ] Matches `screenshots/desktop-full.png` at 1440px and `mobile-full.png` at 390px.
- [ ] No horizontal scroll at 360px.
- [ ] All text passes WCAG AA contrast; all buttons are real links/buttons with
      visible focus.
- [ ] `npm run build` and `npm run lint` pass.
- [ ] No `[BRACKETED]` placeholder left before launch.
