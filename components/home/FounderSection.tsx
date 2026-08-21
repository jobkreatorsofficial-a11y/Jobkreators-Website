import Image from "next/image";
import { Quote } from "lucide-react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { FOUNDER } from "@/lib/data";

export default function FounderSection() {
  const credentials = FOUNDER.background.split(" · ");

  return (
    <Section surface="subtle">
      <Container>
        {/* items-start, not items-center: the text column is far taller than the
            photo, so centering used to drop the photo ~315px below the heading and
            strand dead space above AND below it. Top-aligned, the two columns read
            as one editorial spread. */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Photo — sticky at lg so it tracks the bio instead of leaving a void
              under itself once the text runs past it. */}
          <Reveal className="relative mx-auto w-full max-w-sm lg:sticky lg:top-24 lg:max-w-none">
            {/* Accent glow halo behind the frame — softer on light. */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-accent/10 blur-3xl dark:bg-accent/15"
            />
            {/* Height is unchanged below lg (same clamp, now expressed as a class so
                lg can override it); at lg the frame fills the column at 4:5 instead
                of being capped at 448x560 inside a 576px column. */}
            <div className="relative h-[clamp(380px,55vw,560px)] overflow-hidden rounded-2xl border border-border-strong bg-surface-2 lg:aspect-[4/5] lg:h-auto">
              <Image
                src={FOUNDER.photo}
                alt={`${FOUNDER.name}, ${FOUNDER.title} of JOBKREATORS`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 90vw, 45vw"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg/80 to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <div className="glass rounded-xl p-4">
                  <p className="text-body-lg font-bold text-text">{FOUNDER.name}</p>
                  <p className="text-body-sm text-text-muted">{FOUNDER.title}</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <Reveal delay={0.1}>
            <Eyebrow>THE FOUNDER</Eyebrow>
            {/* h1-tier, not display-tier: this is a long column-constrained
                editorial heading, not a hero line. At display-md it ran 56px / 240px
                tall in a 576px column and pushed the whole story down the page. */}
            <h2 className="mt-3 mb-5 font-display text-h1 md:text-h1-md">
              Built from a belief that <span className="text-accent">every job seeker</span> deserves their dream role.
            </h2>

            {/* Pull-quote sits tight under the heading, and the bio flows directly
                out of it at normal paragraph rhythm (20px) rather than a 32px jump. */}
            <div className="relative mb-5 border-l-2 border-accent pl-5">
              <Quote size={20} className="mb-2 text-accent" aria-hidden />
              <p className="text-body-lg italic leading-relaxed text-text-muted">{FOUNDER.story}</p>
            </div>

            {/* Bio draft — Akarsh to review and approve before considered final. */}
            <div className="mb-6 space-y-4">
              {FOUNDER.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="text-body leading-relaxed text-text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <ul className="mb-6 flex flex-wrap gap-3">
              {credentials.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2 text-caption text-text-muted transition-colors duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:border-accent hover:text-text"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>

            <p className="text-h4 font-bold text-text">{FOUNDER.name}</p>
            <p className="text-body-sm font-medium text-accent">{FOUNDER.title}, JOBKREATORS</p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
