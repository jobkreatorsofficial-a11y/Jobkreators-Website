# Client logos

All 17 anchor-client marks are supplied (PNG, 2026-08-21) and render in the
homepage trust marquee — `components/home/LogoWall.tsx`.

## How the wall renders

Every mark sits in an identical **white chip** (64px tall, rounded, hairline
border) — white in *both* light and dark theme, deliberately, because the marks
arrive in mixed formats (transparent PNG, opaque white-background PNG, full
colour) and only a uniform chip makes them read as one system. The logo inside is
`object-contain`, capped at 36px tall and to the chip width.

`LogoWall` resolves each mark **at build time**, in this order:

1. `trimmed/<slug>.png` — generated, preferred (see below)
2. `<slug>.svg`
3. `<slug>.png` — the original you dropped here
4. nothing → the same white chip renders the company **name**

So a missing, renamed, or not-yet-normalized file degrades to "slightly small
logo" or a styled text chip, never a broken image. All four rungs are exercised.

> Because the check runs at build time (Server Component + `existsSync`), a
> newly-added or renamed logo only appears after the next build/redeploy — not on
> a live page refresh. Locally, restart `npm run dev`.

## ⚠️ Adding or replacing a logo — run the normalizer

```bash
node scripts/normalize-client-logos.mjs
```

**Drop your file at `public/logos/<slug>.png` and then run that.** It writes a
margin-stripped copy to `public/logos/trimmed/`, which is what actually renders.
Your original is never modified — it stays here as the source of truth.

This step matters more than it sounds. The chip fits the logo with
`object-contain`, which fits the **file box, not the ink** — so a mark exported
with generous padding renders tiny beside a tightly-cropped one. The supplied set
ranged from **12% ink** (`freed-care.png`: a 225×225 file holding a 141×43 mark)
to 100%, which made the wall look ragged until it was normalized. The script also
strips decorative full-bleed bands from assets that are really slide exports
(`brightchamps.png` shipped with a 3200×26 rainbow bar along its bottom edge).

Ideal source file: the mark cropped tight to its ink, transparent background,
≥400px on its long edge. Anything else still works — it just needs the normalizer.

## Known asset quality notes

- **`brightchamps.png`** is a banner/slide export (3200×2401, logo floating in a
  near-white gradient + rainbow footer bar), not a logo file. The normalizer
  recovers a usable 2159×479 lockup, but ask BrightChamps for a clean logo.
- **`k21-academy.png`** and **`zell-education.png`** are circular badges with fine
  print inside; legible at chip size but inherently busier than the wordmarks.

## Slugs (17 anchor clients)

| File                                    | Company                       |
| --------------------------------------- | ----------------------------- |
| `scaler.png`                            | Scaler                        |
| `upgrad.png`                            | upGrad                        |
| `great-learning.png`                    | Great Learning                |
| `emeritus.png`                          | Emeritus                      |
| `univo-education.png`                   | UNIVO Education               |
| `interview-kickstart.png`               | Interview Kickstart           |
| `hero-vired.png`                        | Hero Vired                    |
| `unext-learning.png`                    | UNext Learning                |
| `k21-academy.png`                       | K21 Academy                   |
| `zell-education.png`                    | Zell Education                |
| `nulearn.png`                           | Nulearn                       |
| `suraasa.png`                           | Suraasa                       |
| `boston-institute-of-analytics.png`     | Boston Institute of Analytics |
| `yangpoo-education.png`                 | Yangpoo Education             |
| `brightchamps.png`                      | BrightChamps                  |
| `freed-care.png`                        | Freed Care                    |
| `equentis.png`                          | Equentis                      |

The company list itself lives in `CLIENTS` in `lib/data.ts` — edit there to add,
remove or rename a company. **The `slug` field must match the filename stem
above**; a mismatch silently falls back to the name-only chip.

## Rules

- **Logo use requires written permission from the company.** Each client must
  supply the real logo with documented usage rights.
- **DO NOT scrape or reuse** any logo without that permission.
- Contact each partnership team **via Akarsh**.
