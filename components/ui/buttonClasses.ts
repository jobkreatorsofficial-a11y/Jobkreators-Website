import { cn } from "@/lib/cn";

// Pure (non-"use client") button styling shared by the <Button> client component
// and by navigational CTAs that render a real <Link>/<a> (a <button> can't be
// nested in an anchor, and Slot/asChild isn't available). Keeping this in a plain
// module lets Server Components import buttonClasses without pulling in client code.

export type ButtonVariant = "primary" | "secondary" | "ghost" | "link";
export type ButtonSize = "sm" | "md" | "lg";

// `group/btn` lets the leading icon react to hover on the whole control (see
// BUTTON_ICON_MOTION). Interaction timing is the house 250ms ease-out; the press
// is deliberately faster (150ms) so it still feels crisp under the finger.
//
// TAILWIND v4 GOTCHA — use the bare `transition` utility, not an arbitrary
// `transition-[…,transform]` list. v4 compiles `translate-*` / `scale-*` /
// `rotate-*` to the standalone `translate` / `scale` / `rotate` CSS properties,
// NOT to `transform`, so a hand-written list naming `transform` transitions
// nothing and the movement snaps. The default `transition` property list covers
// all four. This applies to every hover lift / icon nudge / underline draw here.
export const BUTTON_BASE =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium " +
  "transition duration-[var(--duration-base)] ease-[var(--ease-out-expo)] " +
  "active:duration-[var(--duration-fast)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50";

export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-accent text-accent-fg hover:bg-accent-2 hover:shadow-[var(--shadow-lg)] shadow-[var(--shadow-glow-accent)]",
  secondary:
    "border border-border-strong bg-transparent text-text hover:bg-surface-2 hover:border-accent",
  ghost: "bg-transparent text-text hover:bg-surface-2",
  // `link` underline animates in from the left on hover (handled inside <Button>).
  link: "group/link bg-transparent px-0 text-accent hover:text-accent-2",
};

/**
 * Applied to a button/CTA's leading icon so an arrow nudges forward on hover.
 * Exported (not just used inside <Button>) because navigational CTAs render a
 * real <Link>/<a> via buttonClasses() and supply their own icon element.
 */
export const BUTTON_ICON_MOTION =
  "transition duration-[var(--duration-base)] ease-[var(--ease-out-expo)] " +
  "group-hover/btn:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/btn:translate-x-0";

export const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-body-sm",
  md: "h-11 px-5 text-body",
  lg: "h-12 px-6 text-body-lg",
};

/** Icon px size per button size — also used by link/anchor CTAs. */
export const BUTTON_ICON_SIZE: Record<ButtonSize, number> = { sm: 16, md: 18, lg: 20 };

/**
 * buttonClasses — the Button's class composition, exposed so navigational CTAs
 * can render a real `<Link>`/`<a>` with identical styling. The magnetic hover is
 * button-only; link CTAs get the same surface, sizing and focus treatment.
 */
export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
): string {
  return cn(BUTTON_BASE, BUTTON_VARIANTS[variant], BUTTON_SIZES[size], className);
}
