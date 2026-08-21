import { Quote } from "lucide-react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/lib/data";

// Testimonials are representative composites approved by JOBKREATORS. Replace
// with attributed real testimonials as they become available. Attribution is
// role + company type only — never a named individual (see lib/data.ts).
export default function Testimonials() {
  return (
    <Section>
      <Container>
        <Reveal className="mb-12 text-center md:mb-16">
          <Eyebrow className="justify-center">TESTIMONIALS</Eyebrow>
          <h2 className="mt-3 font-display text-display md:text-display-md">
            What clients and candidates say
          </h2>
        </Reveal>

        {/* 3-card grid on desktop (2 rows of 3), single column on mobile. */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 0.1}>
              <figure className="group/quote relative h-full overflow-hidden rounded-2xl border border-border bg-surface p-8 transition duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-accent hover:shadow-[var(--shadow-lg)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                {/* Decorative accent quote mark behind the card. */}
                <Quote
                  className="pointer-events-none absolute -right-2 -top-2 text-accent/10 transition-colors duration-[var(--duration-base)] group-hover/quote:text-accent/20"
                  size={96}
                  strokeWidth={1}
                  aria-hidden
                />
                <blockquote className="relative text-body-lg leading-relaxed text-text">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="relative mt-6 flex items-center gap-3 border-t border-border pt-6">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-3 text-caption font-semibold text-accent"
                    aria-hidden
                  >
                    {t.avatar}
                  </span>
                  <div>
                    <div className="text-body font-medium text-text">{t.role}</div>
                    <div className="text-body-sm text-text-muted">
                      {t.kind === "candidate" ? "Candidate placed by JOBKREATORS" : t.company}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
