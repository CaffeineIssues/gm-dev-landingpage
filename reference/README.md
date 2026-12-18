# Reference folder

Everything needed to continue the GM Desenvolvimento home page with another
person or model.

| File | What it is |
|---|---|
| `BUILD_SPEC.md` | Layout, design tokens, sections, responsive rules, what's left to fill |
| `IMAGE_PROMPTS.md` | One prompt per image on the page, with file name and size |
| `PROMPT_FOR_BUILDER.md` | A ready-to-paste prompt for another model |
| `screenshots/` | The built page: `desktop-full.png`, `mobile-full.png`, and one desktop crop per section and per case card |
| `design-source/` | The original mockups (v1 dark, v2 clean) as HTML source, for reference only |

To refresh the screenshots after changes: `npm run build && npx next start -p 3123`,
then capture `http://localhost:3123` at 1440px and 390px wide.
