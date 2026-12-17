import type { Metadata } from "next";
import ProjectCaseStudy from "@/components/project-case-study";
import ProjectPreview from "@/components/project-preview";

export const metadata: Metadata = {
  title: "Apex Automotive Case Study | ARCFORM DIGITAL",
  description:
    "A self-initiated demonstration case study for a fictional South African automotive business, created by ARCFORM DIGITAL.",
};

export default function ApexAutomotiveCaseStudy() {
  return (
    <ProjectCaseStudy
      title="Apex Automotive"
      category="Automotive · Business website"
      introduction="A premium showroom website concept for a fictional South African automotive business, centred on thoughtful discovery and a clear enquiry journey."
      overview="This self-initiated project explores how a fictional automotive business could present its services and sample vehicle collection in one responsive experience. The concept combines editorial storytelling with practical browsing and a browser-only enquiry interaction."
      problem="The fictional brief calls for a more approachable way to explore sample vehicles, understand the business, and find a clear next step—without overwhelming visitors with information."
      solution="I developed a responsive showroom concept with focused navigation, service and approach sections, four dedicated vehicle-category pages with galleries and illustrative specifications, and a validated enquiry form with local confirmation."
      features={[
        "Responsive homepage and navigation",
        "Service and business-story sections",
        "Four linked vehicle categories with dedicated showcase pages",
        "Representative vehicle photography and illustrative sample specifications",
        "Accessible enquiry form with browser-only confirmation",
      ]}
      technologies={["React", "Next.js", "TypeScript", "CSS", "Responsive design", "SVG"]}
      demoHref="/projects/apex-automotive"
      preview={<ProjectPreview kind="automotive" />}
    />
  );
}
