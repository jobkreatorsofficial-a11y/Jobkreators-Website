import { cn } from "@/lib/cn";

type SectionProps = {
  /** Background elevation. "default" = page bg, others step up the surface. */
  surface?: "default" | "subtle" | "elevated";
  /** Anchor target id for in-page scrolling. */
  id?: string;
  className?: string;
  children: React.ReactNode;
};

const SURFACES: Record<NonNullable<SectionProps["surface"]>, string> = {
  default: "bg-bg",
  subtle: "bg-surface",
  elevated: "bg-surface-2",
};

/**
 * Section — vertical rhythm wrapper for a page region. Owns the section's
 * vertical padding and optional surface elevation so every section stacks
 * consistently. Pair with <Container> for horizontal layout.
 *
 * Rhythm: 64 / 80 / 96px (base / md / lg). Was 64 / 96 / 128 — at lg that put
 * 256px between two adjacent sections' content, which read as a dead band on
 * large screens rather than as breathing room. The base (mobile) value is
 * deliberately unchanged; mobile spacing is already tuned.
 */
export default function Section({
  surface = "default",
  id,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-20 lg:py-24",
        SURFACES[surface],
        // Smooth-scroll anchors clear the fixed navbar.
        id && "scroll-mt-24",
        className,
      )}
    >
      {children}
    </section>
  );
}
