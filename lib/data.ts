export const SITE = {
  name: "JOBKREATORS",
  tagline: "Hire smarter. Hire in 72 hours.",
  domain: "jobkreators.com",
  founded: 2019,
  hq: "Agra, India",
  phone: "+91 7017132179",
  whatsapp: "+917017132179",
  email: "Recruitment.Team@jobkreators.com",
  // Social. Tracking params (`igsh`, `mibextid`) are stripped — the canonical
  // URLs below resolve identically and don't leak a referral fingerprint.
  linkedin: "https://www.linkedin.com/in/jobkreators-recruitment-and-consultancy-7b4395179/",
  instagram: "https://www.instagram.com/we_jobkreators_",
  instagramHandle: "@we_jobkreators_",
  // The supplied /share/1JeDGsXdYd/ link 302s to this canonical page URL; using
  // the destination directly avoids the redirect hop and won't rot if the share
  // token is regenerated.
  facebook: "https://www.facebook.com/JOBKREATORS",
} as const;

// Two offices. Single source for the footer, contact page, About and JSON-LD.
export const OFFICES = [
  { role: "HQ", city: "Agra", region: "Uttar Pradesh", country: "India", note: "Headquarters, since 2019" },
  { role: "Delhi NCR office", city: "Noida", region: "Uttar Pradesh", country: "India", note: "Delhi NCR operations" },
] as const;

export const STATS = [
  { value: 3400, suffix: "+", label: "Placements Made" },
  { value: 242, suffix: "+", label: "Clients Served" },
  { value: 94, suffix: "%", label: "Fulfillment Rate" },
  { value: 8, prefix: "", suffix: " Days", label: "Avg. Time-to-Hire" },
  { value: 30, suffix: "+", label: "Team Members" },
  { value: 6, suffix: "+", label: "Years in Business" },
] as const;

// NOTE: the homepage `ServicesGrid` keys its icons off `service.id` and renders a
// single brand accent (no per-card hex). The `icon`/`color` fields below are
// LEGACY — still consumed only by the inner `/services` page, which is out of
// scope this pass and will be migrated (and these fields removed) in the
// inner-page pass. Do not introduce new hardcoded hex on the homepage.
// TODO(client): if a 6th service is offered, add it here; the grid lays out 1/2/3
// columns, so adding a 6th balances the last row cleanly.
export const SERVICES = [
  {
    id: "permanent",
    title: "Permanent Recruitment",
    description: "End-to-end hiring for full-time roles across functions — from screening to offer negotiation.",
    icon: "Users",
    color: "#0066FF",
  },
  {
    id: "bulk",
    title: "Bulk & Volume Hiring",
    description: "Scale your workforce fast. We deliver hundreds of qualified hires in compressed timelines.",
    icon: "Zap",
    color: "#6366F1",
  },
  {
    id: "tech",
    title: "Tech & Engineering Hiring",
    description: "Specialized sourcing for software engineers, data scientists, DevOps, and product teams.",
    icon: "Code2",
    color: "#06B6D4",
  },
  {
    id: "non-tech",
    title: "Non-Tech Hiring",
    description: "Sales, Marketing, Finance, HR, Legal and Operations — every function, every level.",
    icon: "Briefcase",
    color: "#8B5CF6",
  },
  {
    id: "career",
    title: "Career Counseling",
    description: "Personalized guidance for job seekers to identify the right roles and land their dream job.",
    icon: "GraduationCap",
    color: "#F59E0B",
  },
] as const;

export const INDUSTRIES = [
  "Technology / SaaS",
  "Banking & Finance",
  "Healthcare & Pharma",
  "Manufacturing",
  "Retail & D2C",
  "EdTech & Education",
  "Real Estate",
  "Media & Advertising",
  "FMCG",
  "Logistics",
  "Insurance",
  "Legal",
] as const;

export const PROCESS = [
  {
    step: "01",
    title: "Sourcing",
    description: "Proprietary AI engine sources matched talent from a network of 500,000+ professionals.",
  },
  {
    step: "02",
    title: "Screening",
    description: "We rigorously screen the sourced pool against your exact role requirements.",
  },
  {
    step: "03",
    title: "Follow-Up",
    description: "Dedicated relationship managers follow up to keep candidates warm and engaged.",
  },
  {
    step: "04",
    title: "Retention",
    description: "We don't stop at offer acceptance — we ensure candidates join and stay with you.",
  },
] as const;

/**
 * Testimonials are representative composites approved by JOBKREATORS. Replace
 * with attributed real testimonials as they become available.
 *
 * Attribution is deliberately GENERIC-PROFESSIONAL — role plus company *type*,
 * never a named individual or a named client. Putting a real person's name behind
 * a composite quote would be fabricating an endorsement, so the shape below has
 * no `name` field at all; `id` (not a person) is the React key.
 *
 * `kind` splits the wall roughly 50/50 between the two audiences the site serves:
 *   "employer"  — speed (72h), shortlist quality, less hiring lift, AI + human.
 *   "candidate" — free for candidates, real guidance, fast placement, comms.
 */
export const TESTIMONIALS = [
  {
    id: "edtech-ta-head",
    kind: "employer",
    quote:
      "We'd been sitting on four open Academic Counsellor roles for six weeks. JOBKREATORS sent a shortlist of nine inside three days and we hired three of them. What stood out was that the shortlist was actually short — nobody on it was a stretch.",
    role: "Head of Talent Acquisition",
    company: "EdTech Company",
    avatar: "TA",
  },
  {
    id: "d2c-founder",
    kind: "employer",
    quote:
      "As a founder I was doing my own screening at midnight. Handing that to Akarsh's team gave me my week back. The AI shortlist gets you close, but it's the follow-up call from their recruiter that tells you which two candidates will actually say yes.",
    role: "Founder",
    company: "D2C Startup",
    avatar: "FD",
  },
  {
    id: "fin-services-hr",
    kind: "employer",
    quote:
      "We ran a 40-person branch expansion with them across four cities. Fulfilment was in the nineties and, more importantly, almost everyone was still with us a year later. That retention is the number I judge a recruitment partner on.",
    role: "HR Director",
    company: "Financial Services Firm",
    avatar: "HR",
  },
  {
    id: "senior-data-analyst",
    kind: "candidate",
    quote:
      "I'd been applying cold for months with nothing back. Someone from JOBKREATORS actually read my CV, told me honestly which roles I wasn't ready for, and put me forward for two I hadn't considered. I signed in under three weeks.",
    role: "Placed as Senior Data Analyst",
    company: "Candidate",
    avatar: "DA",
  },
  {
    id: "product-manager-saas",
    kind: "candidate",
    quote:
      "What I appreciated most was being kept in the loop. I always knew where my application stood, what the next round looked like, and what the company was really after. And it cost me nothing — I kept waiting for the catch.",
    role: "Placed as Product Manager, SaaS",
    company: "Candidate",
    avatar: "PM",
  },
  {
    id: "non-tech-to-tech",
    kind: "candidate",
    quote:
      "Moving out of operations into a tech role felt impossible on paper. They helped me reframe six years of experience into something a hiring manager could see, then prepped me before every round. I'm nine months in and glad I called them.",
    role: "Career transition, Non-Tech to Tech",
    company: "Candidate",
    avatar: "CT",
  },
] as const;

/**
 * Anchor clients shown in the homepage trust marquee (`components/home/LogoWall`).
 * `slug` is the logo filename stem: drop `public/logos/<slug>.svg` (or `.png`) and
 * the mark renders automatically above the name — until then the card is
 * name-only. See `public/logos/README.md` for the naming + permission rules.
 *
 * TODO(client): confirm the exact legal name for the `boston` entry — "Boston"
 * alone is ambiguous. There is a LIVE role in the jobs DB for "Boston Institute
 * of Analytics (BIA)", which is almost certainly the intended company; Akarsh to
 * confirm, then change `name` here to the full legal name before this ships as a
 * public trust claim.
 */
export const CLIENTS = [
  { name: "Scaler", slug: "scaler" },
  { name: "upGrad", slug: "upgrad" },
  { name: "Great Learning", slug: "great-learning" },
  { name: "Emeritus", slug: "emeritus" },
  { name: "UNIVO Education", slug: "univo" },
  { name: "Interview Kickstart", slug: "interview-kickstart" },
  { name: "Hero Education", slug: "hero-education" },
  { name: "UNext Learning", slug: "unext-learning" },
  { name: "Freed Care", slug: "freed-care" },
  { name: "K21 Academy", slug: "k21-academy" },
  { name: "Bhanzu", slug: "bhanzu" },
  { name: "Zell Education", slug: "zell-education" },
  { name: "Nulearn", slug: "nulearn" },
  { name: "Suraasa", slug: "suraasa" },
  { name: "Boston", slug: "boston" },
  { name: "Yangpoo Education", slug: "yangpoo-education" },
  { name: "Equentis", slug: "equentis" },
] as const;

/**
 * Bio draft — Akarsh to review and approve before considered final.
 *
 * `story` is the first-person pull-quote (rendered in the accent quote block);
 * `bio` is the flowing third-person prose beneath it. Kept as separate paragraphs
 * rather than one blob so the section can space them properly.
 */
export const FOUNDER = {
  name: "Akarsh Sharma",
  title: "Founder & Director",
  story:
    "Hiring shouldn't take months, and looking for work shouldn't feel like shouting into a void. I started JOBKREATORS to fix both ends of that at once.",
  bio: [
    "Akarsh Sharma has spent his career building businesses from the ground up. Before recruitment, he ran and scaled ventures in electronics distribution — work that taught him something most hiring firms miss: a company is only ever as good as the people who show up for it, and finding those people is genuinely hard.",
    "He founded JOBKREATORS in Agra in 2019 after watching the same story play out again and again. Good companies would leave a critical role open for months. Good candidates would send out a hundred applications and hear back from none of them. Both sides wanted the same thing and neither could find the other. So he built a firm to sit in the middle and actually close that gap — using AI to search a talent pool no human team could read through alone, then putting a real recruiter on the phone to work out which of those matches will genuinely fit.",
    "That combination is still the whole idea. Today the team works out of Agra and Noida, has made thousands of placements across India, and holds itself to a 72-hour turnaround on a shortlist. It stays free for candidates, because Akarsh believes nobody should have to pay for a shot at a better job. His ambition for the firm is simple enough to say in one line: make JOBKREATORS the name a company trusts with its next hire, and the name a job seeker trusts with their next chapter.",
  ],
  background: "MBA in International Business · Electronics Distribution Leader · Serial Entrepreneur",
  photo: "/founder.jpg",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Jobs", href: "/jobs" },
  { label: "For Employers", href: "/for-employers" },
  { label: "Contact", href: "/contact" },
] as const;

export const AI_CLAIMS = [
  "Proprietary AI Engine",
  "Intelligent Candidate Matching",
  "AI + Human-Curated Shortlists",
  "Global Talent Network",
] as const;
