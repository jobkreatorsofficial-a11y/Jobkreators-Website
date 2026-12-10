# Contributing

Thanks for helping improve the JOBKREATORS website. Small, focused pull requests are easiest to review and safest to merge.

## Before you start

- For anything bigger than a small fix, open an issue first so we can agree on the approach.
- Do not change authentication, the admin proxy (`proxy.ts`), database schema or `/api` route logic without discussing it with the maintainers first.
- Never commit secrets. Real values belong in `.env.local`, which is git-ignored.

## Workflow

1. Fork the repository and create a branch from `main`, for example `fix/jobs-filter-label`.
2. Make your change. Keep each pull request to one concern.
3. Run the checks locally:
   ```bash
   npm install
   npm run lint
   npm run build
   ```
4. Open a pull request against `main` and fill in the template. Describe what changed and how you verified it. Add screenshots for UI changes (light and dark theme).

## Code and design conventions

- TypeScript strict mode. Avoid `any`, and comment it if it is unavoidable.
- Mobile first: write base styles for small screens, then layer `md:` and `lg:` up.
- Use `next/image` for images and the `<Logo>` component for the logo.
- Use the design tokens defined in `app/globals.css`. Do not hardcode hex colours.
- Respect `prefers-reduced-motion` for every animation.
- No `console.log` in committed code.
- This project uses a Next.js version with breaking changes. Read `AGENTS.md` and the guides in `node_modules/next/dist/docs/` before writing framework code.

More detail on the design system is in `DESIGN.md`.

## Reporting bugs and security issues

Use the issue templates for bugs and feature requests. For anything security related, follow `SECURITY.md` instead of opening a public issue.
