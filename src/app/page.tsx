import { HeroSection } from "@/app/components/hero-section";
import { AboutSection } from "@/app/components/about-section";
import { ServicesSection } from "@/app/components/services-section";
import { ProjectsSection } from "@/app/components/projects-section";
import { TransformationSection } from "@/app/components/transformation-section";
import { CaseStudiesSection } from "@/app/components/case-studies-section";
import { FAQSection } from "@/app/components/faq-section";
import { CollaborationCTASection } from "@/app/components/collaboration-cta-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <TransformationSection />
      <CaseStudiesSection />
      <FAQSection />
      <CollaborationCTASection />
    </main>
  );
}
