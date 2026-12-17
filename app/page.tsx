import AboutSection from "@/components/about-section";
import Hero from "@/components/hero";
import ProjectsSection from "@/components/projects-section";
import ServicesSection from "@/components/services-section";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main className="page-shell" id="main-content">
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <ServicesSection />
      </main>
      <SiteFooter />
    </>
  );
}
