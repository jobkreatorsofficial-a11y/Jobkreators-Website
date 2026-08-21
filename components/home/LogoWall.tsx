import { closeSync, existsSync, openSync, readSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { CLIENTS as CLIENT_LIST, INDUSTRIES } from "@/lib/data";

/*
  THE WHITE CHIP. Client marks arrive in wildly mixed shapes and formats — 1:1
  squares next to 3.8:1 wordmarks, transparent PNGs next to opaque white-background
  exports. Rendering them bare produces a ransom note. So every logo (and every
  text fallback) sits in one identical white chip: same height, same width, same
  radius, same hairline. The chip stays WHITE IN DARK THEME on purpose — see the
  --color-logo-chip token in globals.css.

  Resolution happens at BUILD TIME (this is a Server Component), in priority
  order, per slug:

    1. /public/logos/trimmed/<slug>.png  — margin-stripped by
       `node scripts/normalize-client-logos.mjs`. PREFERRED: `object-contain`
       fits the FILE BOX, not the ink, so a mark exported with fat padding renders
       tiny beside a tight one (the supplied set ranges from 12% to 100% ink).
    2. /public/logos/<slug>.svg
    3. /public/logos/<slug>.png          — the client's untouched original.
    4. no file → the same chip renders the company NAME.

  So a missing, renamed, or not-yet-normalized file degrades gracefully (slightly
  small logo, or a styled text chip) and never to a broken image. All 17 marks are
  supplied today; the text fallback is kept deliberately. See the README there.
*/

const LOGO_CANDIDATES = [
  { dir: "trimmed", ext: "png" },
  { dir: "", ext: "svg" },
  { dir: "", ext: "png" },
] as const;

/**
 * Reads a PNG's intrinsic pixel dimensions straight from its IHDR header (bytes
 * 16–23), so <Image> gets the true aspect ratio without pulling `sharp` into the
 * component graph. Exact ratio + a fixed-size chip = zero layout shift.
 */
function pngSize(absPath: string): { width: number; height: number } | null {
  const buf = Buffer.alloc(24);
  let fd: number | undefined;
  try {
    fd = openSync(absPath, "r");
    if (readSync(fd, buf, 0, 24, 0) < 24) return null;
    if (buf.toString("ascii", 12, 16) !== "IHDR") return null;
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    return width > 0 && height > 0 ? { width, height } : null;
  } catch {
    return null;
  } finally {
    if (fd !== undefined) closeSync(fd);
  }
}

type ResolvedLogo = { src: string; width: number; height: number; vector: boolean };

/**
 * OPTICAL SIZING. Fitting every mark to one height cap looks wrong, because a
 * 1:1 badge (K21, Zell, Equentis) then occupies a fraction of the area of a 4:1
 * wordmark beside it and reads as an afterthought. So each mark is scaled to a
 * constant target *area* instead, then clamped to the chip's content box — the
 * standard logo-wall fix. Squares end up tall and narrow-ish, wordmarks short and
 * wide, and they carry comparable visual weight.
 *
 * Computed at build time, emitted as an exact CSS width/height per logo, so the
 * box is fixed before the image loads and layout shift is impossible.
 */
const CONTENT_BOX = { width: 136, height: 44 } as const; // chip 168x64 minus padding
const TARGET_AREA = 3300; // ≈ a 110x30 wordmark

function opticalSize(width: number, height: number) {
  const ratio = width / height;
  let h = Math.sqrt(TARGET_AREA / ratio);
  let w = h * ratio;
  if (h > CONTENT_BOX.height) {
    h = CONTENT_BOX.height;
    w = h * ratio;
  }
  if (w > CONTENT_BOX.width) {
    w = CONTENT_BOX.width;
    h = w / ratio;
  }
  return { width: Math.round(w), height: Math.round(h) };
}

function resolveLogo(slug: string): ResolvedLogo | null {
  for (const { dir, ext } of LOGO_CANDIDATES) {
    const rel = dir ? `${dir}/${slug}.${ext}` : `${slug}.${ext}`;
    const abs = join(process.cwd(), "public", "logos", ...(dir ? [dir] : []), `${slug}.${ext}`);
    if (!existsSync(abs)) continue;
    if (ext === "svg") {
      // SVG has no raster header to read, and Next can't optimize it without
      // dangerouslyAllowSVG — assume a typical wordmark ratio, served as-is.
      return { src: `/logos/${rel}`, ...opticalSize(3, 1), vector: true };
    }
    const size = pngSize(abs);
    if (size) return { src: `/logos/${rel}`, ...opticalSize(size.width, size.height), vector: false };
  }
  return null;
}

const CLIENTS = CLIENT_LIST.map((c) => ({ ...c, logo: resolveLogo(c.slug) }));

type Client = (typeof CLIENTS)[number];

/**
 * One trust chip. Fixed 64px tall and full-width of its slot (the marquee slot is
 * a fixed 168px; the mobile grid cell is fluid), so all 17 read as one row.
 * `decorative` marks the marquee's duplicated copy so screen readers don't hear
 * the same 17 companies twice.
 */
function ClientCard({ client, decorative = false }: { client: Client; decorative?: boolean }) {
  return (
    <div
      {...(decorative ? { "aria-hidden": true } : {})}
      className="flex h-16 w-full items-center justify-center rounded-xl border border-brand-navy/10 bg-logo-chip px-4 shadow-[var(--shadow-sm)] transition duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-accent hover:shadow-[var(--shadow-md)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {client.logo ? (
        <Image
          src={client.logo.src}
          alt={decorative ? "" : client.name}
          // 2× the CSS box: gives Next a retina-resolution intrinsic hint with an
          // identical ratio. `width` is what drives Next's srcset, so this also
          // keeps it from generating multi-megapixel variants of a 30px-tall logo.
          // No `sizes` on purpose — that would switch Next to the full
          // deviceSizes+imageSizes srcset (16 URLs × 51 chips ≈ 70KB of HTML).
          width={client.logo.width * 2}
          height={client.logo.height * 2}
          quality={95}
          unoptimized={client.logo.vector}
          // Exact CSS box, fixed before load — layout shift is impossible.
          style={{ width: client.logo.width, height: client.logo.height }}
          className="object-contain"
        />
      ) : (
        // Fallback: same chip, name instead of mark. Ink must read on WHITE in
        // both themes, so this is brand navy — never --color-text.
        <span className="text-center text-caption font-semibold uppercase leading-tight tracking-wide text-brand-navy">
          {client.name}
        </span>
      )}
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
          reduced motion via the global media block in globals.css.
          `marquee-track-clients` is paced (70s) for the 17-chip track so the scroll
          speed matches the services row. Only the DUPLICATE copy is aria-hidden:
          the first copy stays in the a11y tree, because the mobile grid that used
          to carry the names is display:none at this breakpoint. */}
      <div className="relative hidden overflow-hidden md:block marquee-mask">
        <ul className="flex w-max gap-4 marquee-track-clients">
          {CLIENTS.map((c) => (
            <li key={`a-${c.slug}`} className="w-[168px] shrink-0">
              <ClientCard client={c} />
            </li>
          ))}
          {CLIENTS.map((c) => (
            <li key={`b-${c.slug}`} aria-hidden className="w-[168px] shrink-0">
              <ClientCard client={c} decorative />
            </li>
          ))}
        </ul>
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
