import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ApexEnquiryForm from "@/components/apex-enquiry-form";
import ApexAutomotiveGallery from "@/components/apex-automotive-gallery";
import DemoProjectNotice from "@/components/demo-project-notice";

export const metadata: Metadata = {
  title: "Apex Automotive — ARCFORM DIGITAL Demonstration",
  description:
    "A fictional South African automotive website concept created by ARCFORM DIGITAL.",
};

const services = [
  {
    number: "01",
    title: "Vehicle sourcing",
    description:
      "A considered way to explore sample vehicles that fit your needs and preferences.",
  },
  {
    number: "02",
    title: "Guided viewings",
    description:
      "A clear, low-pressure experience for learning more about a vehicle before deciding.",
  },
  {
    number: "03",
    title: "Ownership support",
    description:
      "Helpful information for the practical questions that come with choosing your next car.",
  },
];

export default function ApexAutomotivePage() {
  return (
    <div className="demo-site apex-site">
      <a className="demo-skip-link" href="#apex-main">Skip to content</a>
      <DemoProjectNotice />
      <header className="apex-header">
        <Link aria-label="Apex Automotive home" className="apex-brand" href="#apex-home">
          <span className="apex-brand__mark" aria-hidden="true">A</span>
          <span>
            <strong>APEX</strong>
            <small>AUTOMOTIVE</small>
          </span>
        </Link>
        <nav aria-label="Apex Automotive navigation" className="apex-nav">
          <a href="#apex-services">Services</a>
          <a href="#apex-story">Our approach</a>
          <a href="#apex-collection">Collection</a>
        </nav>
        <details className="apex-mobile-menu">
          <summary>Menu <span aria-hidden="true">⌄</span></summary>
          <nav aria-label="Apex Automotive mobile navigation">
            <a href="#apex-services">Services</a>
            <a href="#apex-story">Our approach</a>
            <a href="#apex-collection">Collection</a>
          </nav>
        </details>
        <a className="apex-header__cta" href="#apex-contact">
          Enquire <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="apex-main">
        <section aria-labelledby="apex-hero-title" className="apex-hero" id="apex-home">
          <div className="apex-hero__copy">
            <p className="demo-eyebrow">A SOUTH AFRICAN AUTOMOTIVE CONCEPT</p>
            <h1 id="apex-hero-title">A better way to find your next drive.</h1>
            <p className="apex-hero__intro">
              Considered vehicles, clear guidance and a more personal way to
              explore what comes next.
            </p>
            <div className="apex-hero__actions">
              <a className="apex-button apex-button--dark" href="#apex-collection">
                Explore the collection <span aria-hidden="true">↓</span>
              </a>
              <a className="apex-text-link" href="#apex-story">
                Discover our approach <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="apex-hero__note">
              <span className="apex-hero__note-mark" aria-hidden="true">ZA</span>
              <span>Independent concept · Sample listings only</span>
            </div>
          </div>
          <div className="apex-hero__visual">
            <div className="apex-hero__photo">
              <Image
                alt="Mechanics servicing a modern vehicle in a bright automotive workshop."
                fill
                loading="eager"
                quality={75}
                sizes="(max-width: 720px) calc(100vw - 48px), (max-width: 980px) 50vw, 48vw"
                src="/images/automotive/workshop-mechanics.jpg"
              />
              <span className="apex-photo__caption">APEX / WORKSHOP</span>
            </div>
            <span className="apex-hero__visual-caption">DESIGNED FOR THE JOURNEY</span>
          </div>
          <a className="apex-hero__scroll" href="#apex-services">
            Scroll to explore <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section
          aria-labelledby="apex-services-title"
          className="apex-section apex-services"
          id="apex-services"
        >
          <div className="apex-section__heading">
            <p className="demo-eyebrow">A MORE THOUGHTFUL EXPERIENCE</p>
            <h2 id="apex-services-title">Good guidance, from first look to final choice.</h2>
          </div>
          <div className="apex-service-grid">
            {services.map((service) => (
              <article className="apex-service-card" key={service.number}>
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span aria-hidden="true" className="apex-service-card__arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="apex-story-title"
          className="apex-story"
          id="apex-story"
        >
          <div
            aria-label="Automotive service photography"
            className="apex-story__visual"
            role="group"
          >
            <div className="apex-story__photo apex-story__photo--feature">
              <Image
                alt="A mechanic inspecting a car engine during a service."
                fill
                quality={75}
                sizes="(max-width: 720px) calc(100vw - 48px), (max-width: 980px) 45vw, 40vw"
                src="/images/automotive/engine-inspection.jpg"
              />
            </div>
            <div className="apex-story__photo apex-story__photo--detail">
              <Image
                alt="A mechanic's hands using a tool to work on an engine component."
                fill
                quality={75}
                sizes="(max-width: 720px) 45vw, (max-width: 980px) 22vw, 20vw"
                src="/images/automotive/engine-repair-hands.jpg"
              />
            </div>
            <div className="apex-story__photo apex-story__photo--components">
              <Image
                alt="Close-up of an exposed engine bay and mechanical components."
                fill
                quality={75}
                sizes="(max-width: 720px) 45vw, (max-width: 980px) 22vw, 20vw"
                src="/images/automotive/engine-bay.jpg"
              />
            </div>
            <span className="apex-story__visual-label">SERVICE / REPAIR / DETAIL</span>
          </div>
          <div className="apex-story__copy">
            <p className="demo-eyebrow">A CONCEPT BUILT AROUND CLARITY</p>
            <h2 id="apex-story-title">The right car starts with the right conversation.</h2>
            <p>
              Apex Automotive is a fictional South African business concept
              developed by ARCFORM DIGITAL. This page explores a refined
              showroom experience, with sample vehicles and a simple enquiry
              flow.
            </p>
            <p>
              Every detail is designed to make browsing feel straightforward:
              useful information, calm presentation and room to make your own
              decision.
            </p>
            <Link className="apex-text-link" href="/#projects">
              Back to all demonstrations <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section
          aria-labelledby="apex-collection-title"
          className="apex-section apex-collection"
          id="apex-collection"
        >
          <div className="apex-section__heading apex-section__heading--split">
            <div>
              <p className="demo-eyebrow">THE APEX COLLECTION</p>
              <h2 id="apex-collection-title">Find your kind of drive.</h2>
            </div>
            <p>
              Explore four vehicle categories. This fictional showcase uses representative photography and sample details.
            </p>
          </div>
          <ApexAutomotiveGallery />
        </section>

        <section
          aria-labelledby="apex-contact-title"
          className="apex-contact"
          id="apex-contact"
        >
          <div className="apex-contact__intro">
            <p className="demo-eyebrow">START A CONVERSATION</p>
            <h2 id="apex-contact-title">Tell us what you&apos;re looking for.</h2>
            <p>
              Try the enquiry flow. This fictional form runs only in your
              browser and does not send or store the details you enter.
            </p>
            <div className="apex-contact__meta">
              <span>LOCATION</span>
              <strong>South Africa · fictional concept</strong>
            </div>
          </div>
          <ApexEnquiryForm />
        </section>
      </main>

      <footer className="apex-footer">
        <Link className="apex-brand" href="#apex-home">
          <span className="apex-brand__mark" aria-hidden="true">A</span>
          <span><strong>APEX</strong><small>AUTOMOTIVE</small></span>
        </Link>
        <span>A fictional brand concept by ARCFORM DIGITAL.</span>
        <a href="#apex-home">Back to top ↑</a>
      </footer>
    </div>
  );
}
