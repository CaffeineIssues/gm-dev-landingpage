# Image prompts

Every picture on the home page, with a prompt to generate it. Save each file in
`public/images/` with the name given, then set the matching `image` path in
`src/content/site.ts`. Until then the page shows a grey labelled placeholder.

**Rules for all images**
- Real product screens beat generated ones. Where a prompt says "screen", take a
  real screenshot of the product and only generate the device and background
  around it (most image tools can place a screenshot onto a device mockup).
- Never generate fake logos, fake client names or fake numbers inside the image.
- Style: clean, bright, lots of empty space, soft natural shadows, no text in the image.
- Brand colors: ink `#111111`, purple `#3C1D5B`, beige `#F1E7DA`, teal `#0F5E57`,
  orange `#C2410C`, light grey `#F5F5F5`.
- Export PNG (transparent where noted) or WebP, at 2x the display size.

---

## 1. Founder portrait (hero)
- **File:** `public/images/hero-gabriel-bw.png` → `hero.image`
- **Size:** 1120 × 933 px (6:5), transparent background
- **Use your real photo.** This is an edit prompt, not a generation prompt.

> Edit this photo: convert to high-contrast black and white, remove the background
> completely (transparent PNG), keep head and shoulders only, crop so the shoulders
> touch the bottom edge of the frame, face centered and looking at the camera, soft
> even studio lighting, sharp detail on hair and eyes, no retouching that changes the
> face, no added objects.

## 2. DeoVita phone lying flat (featured case)
- **File:** `public/images/cases/deovita-phone.png` → `featuredCase.image`
- **Size:** 1200 × 600 px (2:1), transparent or `#F5F5F5` background
- Only use if you keep DeoVita on the site (it was an employment, see README).

> Photorealistic 3D render of a modern black smartphone lying flat on a light grey
> surface, seen from a low three-quarter angle, the phone rotated about 15 degrees,
> screen facing up showing [PLACE REAL DEOVITA APP SCREENSHOT], soft diffused
> shadow under the phone, clean studio lighting, minimal, lots of empty space
> around it, no text, no hands.

## 3. Rescue service illustration (purple card)
- **File:** `public/images/rescue-3d.png` → `rescueCard.image`
- **Size:** 1280 × 560 px (16:7), transparent background, sits on `#3C1D5B`

> Playful 3D illustration in soft clay style, floating objects on a transparent
> background: a cracked gear being repaired with a small wrench, a browser window
> with code brackets, a small rocket taking off, a checklist with check marks.
> Colors: lavender, soft purple, white, a touch of warm orange. Matte materials,
> soft studio lighting, gentle shadows, objects spread wide across the frame with
> empty space in the middle-top for the headline above. No text, no logos.

## 4. LaPets phone in hand (beige card)
- **File:** `public/images/cases/lapets-hand.png` → `lapets.image`
- **Size:** 1040 × 1300 px (4:5), background `#E7D9C6` or transparent

> Photorealistic image of a hand holding a modern smartphone upright, entering
> from the bottom right of the frame, sleeve in dark grey knit, screen showing
> [PLACE REAL LAPETS APP SCREENSHOT], warm beige background (#E7D9C6), soft natural
> light, shallow depth of field on the hand, phone screen sharp, no text, no logos
> other than what is on the real screenshot.

## 5. Central Drilling Connect screens (white split card)
- **File:** `public/images/cases/central-drilling.png` → `splitCase.image`
- **Size:** 1200 × 1200 px (1:1), background `#F5F5F5` or transparent

> Two modern smartphones (or a laptop and a phone if it is a web platform) floating
> and slightly tilted, overlapping each other, showing [PLACE 2 REAL CENTRAL DRILLING
> CONNECT SCREENSHOTS], light grey background (#F5F5F5), soft drop shadows, clean
> product-shot lighting, minimal, no text, no hands.

## 6. Rastreio Car app (teal grid card)
- **File:** `public/images/cases/rastreio-car.png` → `gridCards[0].image`
- **Size:** 1200 × 900 px (4:3), transparent, sits on `#0F5E57`

> A single modern smartphone seen from the front, slightly cropped by the bottom
> edge of the frame, showing [PLACE REAL RASTREIO CAR APP SCREENSHOT, ideally the
> map or vehicle tracking view], transparent background, subtle shadow, no text.

## 7. LDesk system (white grid card)
- **File:** `public/images/cases/ldesk.png` → `gridCards[1].image`
- **Size:** 1200 × 900 px (4:3), background `#F5F5F5`

> A laptop in three-quarter view, cropped by the bottom edge, screen showing
> [PLACE REAL LDESK SCREENSHOT], light grey background (#F5F5F5), soft shadow,
> clean, minimal, no text.

## 8. Infinity + IQVIA integration (orange grid card)
- **File:** `public/images/cases/infinity-iqvia.png` → `gridCards[2].image`
- **Size:** 1200 × 900 px (4:3), transparent, sits on `#C2410C`

> Clean isometric 3D illustration of two server blocks or app cards connected by
> glowing data lines, small packets flowing from one side to the other, a sync
> arrow icon in the middle. White and light cream objects with soft shadows,
> transparent background, no text, no real company logos.

## 9. Institutional websites collage (grey grid card)
- **File:** `public/images/cases/websites.png` → `gridCards[3].image`
- **Size:** 1200 × 900 px (4:3), background `#E2E2E6`

> Four browser windows stacked and fanned out in a slight isometric perspective,
> each showing a website homepage: [PLACE REAL SCREENSHOTS OF JULIPET 24 HORAS,
> SS&B CONSTRUTORA, SINCONPE/CE AND PROTEGE EXPRESS], light grey background
> (#E2E2E6), soft shadows, clean, no added text.

## 10. Social share image (optional)
- **File:** `public/og.png` (1200 × 630)

> Plain white background, the text "GM Desenvolvimento" in a very wide, heavy
> sans-serif (Archivo Expanded ExtraBold) in #111111, centered, and below it in a
> smaller regular sans-serif "Software sob medida e resgate de projetos travados".
> Lots of white space. (Easier to make in Figma or Canva than with an image model.)
