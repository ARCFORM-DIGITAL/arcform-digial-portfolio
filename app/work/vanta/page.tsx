import type { Metadata } from "next";
import ProjectCaseStudy from "@/components/project-case-study";
import ProjectPreview from "@/components/project-preview";

export const metadata: Metadata = {
  title: "VANTA Case Study | ARCFORM DIGITAL",
  description:
    "A self-initiated e-commerce case study for VANTA, a fictional premium streetwear concept with six coordinated styles.",
};

export default function VantaCaseStudy() {
  return (
    <ProjectCaseStudy
      title="VANTA"
      category="E-commerce · Fictional Streetwear"
      introduction="A premium, minimalist storefront concept for a fictional streetwear label, built around a six-piece monochrome capsule."
      overview="VANTA is a self-initiated demonstration by ARCFORM DIGITAL. It combines a coordinated product catalogue, dedicated product pages and a client-side cart journey. Its lookbook uses royalty-free stock photography with small digital VANTA marks and colour previews; it does not depict real VANTA inventory."
      problem="The fictional brief is to present six distinct streetwear staples as one coherent label, while making product discovery, category filtering and sizing clear."
      solution="I built a responsive capsule storefront with reusable product data, category filters, two-image product galleries, selectable colour previews, size selection and a stateful sample cart. Checkout is simulated in the browser; it does not create an order, process payment or fulfil products."
      features={[
        "Six named VANTA concept styles across tops, outerwear, bottoms and accessories",
        "Category filters, dedicated product pages and two-image galleries",
        "Selectable colour swatches with illustrative digital previews and a photo-matched cap",
        "Digital VANTA marks over illustrative photography, clearly labeled as concept imagery",
        "Cart add, remove, quantity adjustment and sample ZAR totals",
        "Responsive checkout interface with simulated completion; no orders or payments",
      ]}
      technologies={["React", "Next.js", "TypeScript", "CSS", "Client-side state", "Responsive design"]}
      demoHref="/projects/vanta"
      preview={<ProjectPreview kind="commerce" />}
    />
  );
}
