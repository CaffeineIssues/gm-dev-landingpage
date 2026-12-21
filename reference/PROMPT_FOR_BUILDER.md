# Prompt to hand to another model

Copy everything below the line into the other model, together with the
`reference/` folder (or the whole repo).

---

You are working on the company website of GM Desenvolvimento, a small software
house in Fortaleza, Brazil, that builds custom software and rescues stuck or
legacy projects. The site is a Next.js 13 + Tailwind CSS app. All page copy is in
Brazilian Portuguese.

Read these files first:
- `reference/BUILD_SPEC.md`: layout, design tokens, sections and rules.
- `reference/screenshots/`: the target look, desktop (1440px) and mobile (390px).
- `reference/IMAGE_PROMPTS.md`: what each image is and where it goes.
- `src/content/site.ts`: all copy and project data.

Your task: [DESCRIBE THE TASK, e.g. "add a case study page for each project",
"connect the contact form to Resend", "add the images I'm attaching and replace
the placeholders", "rebuild this design in Astro"].

Rules:
- Match the screenshots: extra-wide heavy headlines (Archivo at 125% width),
  Montserrat body, pill buttons, 28px rounded cards, lots of white space.
- Keep all copy in `src/content/site.ts`; components only read from it.
- Do not invent clients, numbers or testimonials. Leave `[BRACKETED]`
  placeholders where real data is missing.
- Never show SECULT work (SIPA, Mapa Cultural) as GM projects.
- Keep it accessible: semantic headings, real links and buttons, AA contrast,
  alt text on every image.
- Run `npm run build` and `npm run lint` before you finish.
