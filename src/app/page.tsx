import { StarfieldCanvas } from "@/components/canvas/StarfieldCanvas";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { AdvantagesSection } from "@/components/sections/AdvantagesSection";
import { BriefBuilderSection } from "@/components/sections/BriefBuilderSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { SITE_CONFIG } from "@/config/site";
import { PROJECTS } from "@/data/projects";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.siteUrl}/#website`,
      url: SITE_CONFIG.siteUrl,
      name: SITE_CONFIG.fullTitle,
      description: SITE_CONFIG.description,
      inLanguage: "id-ID",
    },
    {
      "@type": "Person",
      "@id": `${SITE_CONFIG.siteUrl}/#person`,
      name: SITE_CONFIG.creatorName,
      alternateName: SITE_CONFIG.brandName,
      jobTitle: "Micro Web App Builder",
      url: SITE_CONFIG.siteUrl,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_CONFIG.siteUrl}/#service`,
      name: SITE_CONFIG.brandName,
      description: SITE_CONFIG.description,
      url: SITE_CONFIG.siteUrl,
      areaServed: "ID",
      founder: { "@id": `${SITE_CONFIG.siteUrl}/#person` },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_CONFIG.siteUrl}/#projects`,
      name: "Karya Pilihan RizzFlow",
      itemListElement: PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        description: project.shortSummary,
        ...(project.liveUrl ? { url: project.liveUrl } : {}),
      })),
    },
  ],
};

const SERIALIZED_JSON_LD = JSON.stringify(STRUCTURED_DATA).replace(
  /</g,
  "\\u003c"
);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: SERIALIZED_JSON_LD }}
      />

      {/* Latar Langit Obsidian + 2 Cercah Cahaya + Bintang 3 Kelas (z-0) */}
      <StarfieldCanvas />

      {/* Floating Glass Pill Navbar (Home · About · Projects · Service · Contact) */}
      <Navbar />

      {/* Urutan Section Final Portofolio Utama */}
      <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <AdvantagesSection />
        <WorkflowSection />
        <FaqSection />
        <BriefBuilderSection />
      </main>

      <Footer />
    </>
  );
}