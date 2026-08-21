import Link from "next/link";
import Logo from "@/components/Logo";
import { Phone, Mail, MessageCircle, MapPin } from "lucide-react";
import { LinkedInIcon, InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";
import { SITE, NAV_LINKS, OFFICES } from "@/lib/data";

const whatsappHref = `https://wa.me/${SITE.whatsapp.replace("+", "")}`;

// Every footer link shares one hover contract: 250ms ease-out to the accent.
// `py-1` grows the 18px text line into a ~26px tap target (Lighthouse flagged the
// bare links as too small); on an inline <Link> the padding expands the hit box
// without reflowing the line, so the footer's spacing is unchanged.
const linkHover =
  "text-body-sm text-text-muted transition-colors duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:text-accent";
const linkClass = `inline-block py-1 ${linkHover}`;
const contactLinkClass = `flex items-center gap-2 py-1 ${linkHover}`;
const socialClass =
  "rounded-full border border-border p-2 text-text-muted transition duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:scale-110 hover:border-accent hover:text-accent motion-reduce:transition-none motion-reduce:hover:scale-100";

// Single source for the footer social row — same size, same hover, real labels.
// TODO(client): the LinkedIn URL is a personal-profile-style /in/ link. Ask Akarsh
// whether a LinkedIn *company page* exists and swap to it if so.
const SOCIALS = [
  { label: "LinkedIn", href: SITE.linkedin, Icon: LinkedInIcon },
  { label: "Instagram", href: SITE.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: SITE.facebook, Icon: FacebookIcon },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface text-text">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-5">
              {/* Logo auto-tiles: bare on light, refined cream stamp on dark. */}
              <Logo variant="lockup" size="xl" />
            </div>
            <p className="mb-6 max-w-xs text-body-sm leading-relaxed text-text-muted">
              India&apos;s premium AI-powered recruitment and consultancy firm. Trusted by 242+
              companies across all industries. Headquartered in Agra since 2019.
            </p>
            <p className="mb-6 text-body-sm font-semibold italic text-accent">
              &ldquo;{SITE.tagline}&rdquo;
            </p>
            <div className="flex gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialClass}
                  aria-label={`JOBKREATORS on ${label}`}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="mb-4 text-eyebrow uppercase text-text-subtle">Navigation</h2>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/submit-cv" className={linkClass}>
                  Submit Your CV
                </Link>
              </li>
              <li>
                <Link href="/for-employers/submit-role" className={linkClass}>
                  Submit a Role
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="mb-4 text-eyebrow uppercase text-text-subtle">Contact</h2>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${SITE.phone}`} className={contactLinkClass}>
                  <Phone size={14} aria-hidden />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className={contactLinkClass}>
                  <Mail size={14} aria-hidden />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={contactLinkClass}>
                  <MessageCircle size={14} aria-hidden />
                  WhatsApp Us
                </a>
              </li>
              {OFFICES.map((o) => (
                <li key={o.city} className="flex items-start gap-2 text-body-sm text-text-muted">
                  <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden />
                  <span>
                    {o.role}: {o.city}, {o.region}, {o.country}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="my-10 h-px bg-border" />

        {/* Fine print — © / Privacy / Terms separated by middle dots. */}
        <div className="flex flex-col items-center justify-between gap-4 text-caption text-text-subtle md:flex-row">
          <p>© {new Date().getFullYear()} JOBKREATORS Recruitment and Consultancy. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <Link href="/privacy" className="inline-block py-1 transition-colors duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:text-accent">Privacy</Link>
            <span aria-hidden>·</span>
            <Link href="/terms" className="inline-block py-1 transition-colors duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:text-accent">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
