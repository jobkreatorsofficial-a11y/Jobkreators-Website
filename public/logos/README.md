# Client logos

**TODO: Client logos pending partnership team approval.**

`components/home/LogoWall.tsx` renders each logo automatically above the company
name **as soon as the file exists here**; until then it shows a styled, name-only
placeholder card. Nothing in the code needs to change when a logo arrives.

## How to add a logo

Drop the file in this directory named exactly `<slug>.svg` — **SVG preferred**,
`.png` accepted as a fallback (the component checks `.svg` first, then `.png`).
The mark renders at `max-height: 40px`, auto width, `object-contain`.

> The existence check runs **at build time** (`LogoWall` is a Server Component
> using `existsSync`), so a newly-added logo appears after the next
> build/redeploy — not on a live page refresh. Locally, restart `npm run dev`.

## Slugs (17 anchor clients)

| File (slug)                | Company              |
| -------------------------- | -------------------- |
| `scaler.svg`               | Scaler               |
| `upgrad.svg`               | upGrad               |
| `great-learning.svg`       | Great Learning       |
| `emeritus.svg`             | Emeritus             |
| `univo.svg`                | UNIVO Education      |
| `interview-kickstart.svg`  | Interview Kickstart  |
| `hero-education.svg`       | Hero Education       |
| `unext-learning.svg`       | UNext Learning       |
| `freed-care.svg`           | Freed Care           |
| `k21-academy.svg`          | K21 Academy          |
| `bhanzu.svg`               | Bhanzu (Exploring Infinities) |
| `zell-education.svg`       | Zell Education       |
| `nulearn.svg`              | Nulearn              |
| `suraasa.svg`              | Suraasa              |
| `boston.svg`               | Boston — ⚠️ exact legal name unconfirmed, verify with Akarsh |
| `yangpoo-education.svg`    | Yangpoo Education    |
| `equentis.svg`             | Equentis             |

The company list itself lives in `CLIENTS` in `lib/data.ts` — edit there to add,
remove or rename a company (the `slug` field is what maps to the filename above).

## Rules

- **Logo use requires written permission from the company.** Each client
  **MUST** supply the real logo with documented usage rights before it goes live.
- **DO NOT scrape or reuse** any logo without that permission.
- Contact each partnership team **via Akarsh**.
