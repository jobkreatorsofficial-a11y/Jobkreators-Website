// TODO: Client logos pending partnership team approval. See /public/logos/README.md
import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { CLIENTS as CLIENT_LIST, INDUSTRIES } from "@/lib/data";

/*
  Graceful logo fallback. The company list lives in `lib/data.ts`; here we resolve,
  at build time (Server Component), whether an approved mark has been dropped at
  /public/logos/<slug>.svg or <slug>.png. If it has, the card renders the logo
  above the name; if not, the card is name-only. Nothing to change in code when a
  logo arrives — just add the file. See /public/logos/README.md.
*/
const LOGO_EXTENSIONS = ["svg", "png"] as const;

function resolveLogo(slug: string): string | null {
  for (const ext of LOGO_EXTENSIONS) {
    const file = `${slug}.${ext}`;
    if (existsSync(join(process.cwd(), "public", "logos", file))) return `/logos/${file}`;
  }
  return null;
}

const CLIENTS = CLIENT_LIST.map((c) => ({ ...c, logo: resolveLogo(c.slug) }));

type Client = (typeof CLIENTS)[number];

// Card: logo (when supplied) on top, company name below in small caps.
function ClientCard({ client, decorative = false }: { client: Client; decorative?: boolean }) {
  return (
    <div
      {...(decorative ? { "aria-hidden": true } : {})}
      className="flex h-24 w-full flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface-2 px-5 transition duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-accent hover:shadow-[var(--shadow-md)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {client.logo && (
        <div className="relative h-10 w-full">
          <Image
            src={client.logo}
            alt={client.name}
            fill
            unoptimized
            sizes="160px"
            className="object-contain"
          />
        </div>
      )}
      <span className="text-center text-caption font-medium uppercase tracking-wide text-text-muted">
        {client.name}
      </span>
    </div>
  );
}

export default function LogoWall() {
  return (
    <Section surface="subtle">
      <Container>
        <Reveal className="mb-10 text-center">
          <Eyebrow className="justify-center">TRUSTED BY</Eyebrow>
          {/* 242+ is the aggregate client count, not the length of the wall below. */}
          <h2 className="mt-3 font-display text-h1 md:text-h1-md">
            242+ companies placed their trust in us
          </h2>
        </Reveal>
      </Container>

      {/* Desktop marquee — pauses on hover, fades at both edges, and is stilled for
          reduced motion via the global media block in globals.css. `marquee-track-clients`
          is paced for the 17-card track so the scroll speed matches the services row. */}
      <div className="relative hidden overflow-hidden md:block marquee-mask" aria-hidden>
        <div className="flex w-max gap-4 marquee-track-clients">
          {CLIENTS.map((c) => (
            <div key={`a-${c.slug}`} className="w-48 shrink-0">
              <ClientCard client={c} />
            </div>
          ))}
          {CLIENTS.map((c) => (
            <div key={`b-${c.slug}`} className="w-48 shrink-0">
              <ClientCard client={c} decorative />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile grid */}
      <Container className="md:hidden">
        <ul className="grid grid-cols-2 gap-3">
          {CLIENTS.map((c) => (
            <li key={c.slug}>
              <ClientCard client={c} />
            </li>
          ))}
        </ul>
      </Container>

      {/* Industries — a refined static tag cloud (not a second marquee). */}
      <Container>
        <Reveal className="mt-12 flex flex-wrap justify-center gap-2">
          {INDUSTRIES.map((industry) => (
            <span
              key={industry}
              className="rounded-full border border-border px-4 py-1.5 text-caption text-text-muted transition-colors duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:border-accent hover:text-text"
            >
              {industry}
            </span>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
