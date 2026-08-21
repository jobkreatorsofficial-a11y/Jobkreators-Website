import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import MatchingEngineSection from "@/components/home/MatchingEngineSection";
import ServicesGrid from "@/components/home/ServicesGrid";
import AIDashboard from "@/components/home/AIDashboard";
import ProcessSteps from "@/components/home/ProcessSteps";
import LogoWall from "@/components/home/LogoWall";
import Testimonials from "@/components/home/Testimonials";
import ForJobSeekers from "@/components/home/ForJobSeekers";
import FounderSection from "@/components/home/FounderSection";
import CandidateCTA from "@/components/home/CandidateCTA";
import JsonLd from "@/components/JsonLd";
import { SITE, FOUNDER, OFFICES } from "@/lib/data";

const SITE_URL = "https://jobkreators.com";

// ForJobSeekers reads the live open-role count from Neon, so ISR the homepage
// (≤60s stale) instead of letting that read make the whole page dynamic.
export const revalidate = 60;

// Organization + one LocalBusiness node per office (Agra HQ + Noida) so Google can
// surface both locations.
const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "JOBKREATORS",
      legalName: "JOBKREATORS Recruitment and Consultancy",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/jk-lockup-light.png`,
      description:
        "India's premium AI-powered recruitment and consultancy firm. Pan-India hiring experts since 2019.",
      foundingDate: "2019",
      founder: { "@type": "Person", name: FOUNDER.name },
      email: SITE.email,
      telephone: SITE.phone,
      sameAs: [SITE.linkedin, SITE.instagram, SITE.facebook],
    },
    ...OFFICES.map((o) => ({
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness-${o.city.toLowerCase()}`,
      name: `JOBKREATORS — ${o.city}`,
      url: SITE_URL,
      image: `${SITE_URL}/brand/jk-lockup-light.png`,
      email: SITE.email,
      telephone: SITE.phone,
      priceRange: "Free for candidates",
      address: {
        "@type": "PostalAddress",
        addressLocality: o.city,
        addressRegion: o.region,
        addressCountry: "IN",
      },
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    })),
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={ORG_SCHEMA} />
      <Navbar />
      <main id="main">
        <Hero />
        <StatsBar />
        <MatchingEngineSection />
        <ServicesGrid />
        <AIDashboard />
        <ProcessSteps />
        <LogoWall />
        <Testimonials />
        <ForJobSeekers />
        <FounderSection />
        <CandidateCTA />
      </main>
      <Footer />
    </>
  );
}
