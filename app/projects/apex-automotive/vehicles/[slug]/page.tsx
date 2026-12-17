import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DemoProjectNotice from "@/components/demo-project-notice";
import {
  apexVehicleCategories,
  getApexVehicleCategory,
} from "@/lib/apex-vehicle-data";

type ApexVehiclePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return apexVehicleCategories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ApexVehiclePageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getApexVehicleCategory(slug);

  if (!vehicle) {
    return {
      title: "Vehicle category not found | Apex Automotive",
    };
  }

  return {
    title: `${vehicle.name} | Apex Automotive Demonstration`,
    description: `${vehicle.category} — a fictional vehicle category showcase by ARCFORM DIGITAL.`,
  };
}

export default async function ApexVehicleCategoryPage({
  params,
}: ApexVehiclePageProps) {
  const { slug } = await params;
  const vehicle = getApexVehicleCategory(slug);

  if (!vehicle) {
    notFound();
  }

  return (
    <div className="demo-site apex-site">
      <a className="demo-skip-link" href="#apex-main">
        Skip to content
      </a>
      <DemoProjectNotice />
      <header className="apex-header">
        <Link
          aria-label="Apex Automotive home"
          className="apex-brand"
          href="/projects/apex-automotive"
        >
          <span aria-hidden="true" className="apex-brand__mark">
            A
          </span>
          <span>
            <strong>APEX</strong>
            <small>AUTOMOTIVE</small>
          </span>
        </Link>
        <nav aria-label="Apex Automotive navigation" className="apex-nav">
          <Link href="/projects/apex-automotive#apex-services">Services</Link>
          <Link href="/projects/apex-automotive#apex-story">Our approach</Link>
          <Link href="/projects/apex-automotive#apex-collection">Collection</Link>
        </nav>
        <details className="apex-mobile-menu">
          <summary>
            Menu <span aria-hidden="true">⌄</span>
          </summary>
          <nav aria-label="Apex Automotive mobile navigation">
            <Link href="/projects/apex-automotive#apex-services">Services</Link>
            <Link href="/projects/apex-automotive#apex-story">Our approach</Link>
            <Link href="/projects/apex-automotive#apex-collection">Collection</Link>
          </nav>
        </details>
        <Link
          className="apex-header__cta"
          href="/projects/apex-automotive#apex-contact"
        >
          Enquire <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <main className="apex-vehicle-detail" id="apex-main">
        <nav aria-label="Breadcrumb" className="apex-vehicle-breadcrumb">
          <Link href="/projects/apex-automotive#apex-collection">
            Vehicle collection
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{vehicle.name}</span>
        </nav>

        <section
          aria-labelledby="apex-vehicle-title"
          className="apex-vehicle-hero"
        >
          <div className="apex-vehicle-hero__media">
            <Image
              alt={vehicle.hero.alt}
              fill
              priority
              quality={85}
              sizes="(max-width: 720px) calc(100vw - 40px), (max-width: 980px) 90vw, 58vw"
              src={vehicle.hero.src}
            />
          </div>
          <div className="apex-vehicle-hero__copy">
            <p className="demo-eyebrow">APEX VEHICLE COLLECTION</p>
            <h1 id="apex-vehicle-title">{vehicle.name}</h1>
            <p className="apex-vehicle-hero__category">{vehicle.category}</p>
            <p className="apex-vehicle-hero__description">
              {vehicle.description}
            </p>
            <p className="apex-vehicle-hero__note">
              Fictional demonstration category. Photography is representative
              and does not depict actual APEX vehicles or inventory.
            </p>
            <Link
              className="apex-button apex-button--dark"
              href="/projects/apex-automotive#apex-contact"
            >
              Enquire about this category <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section
          aria-labelledby="apex-vehicle-gallery-title"
          className="apex-vehicle-gallery"
        >
          <div className="apex-vehicle-section-heading">
            <div>
              <p className="demo-eyebrow">A CLOSER LOOK</p>
              <h2 id="apex-vehicle-gallery-title">From every angle.</h2>
            </div>
            <p>Representative photography for this fictional collection.</p>
          </div>
          <div className="apex-vehicle-gallery__grid">
            {vehicle.gallery.map((photo) => (
              <figure className="apex-vehicle-gallery__item" key={photo.src}>
                <div className="apex-vehicle-gallery__image">
                  <Image
                    alt={photo.alt}
                    fill
                    quality={80}
                    sizes="(max-width: 720px) calc(100vw - 40px), (max-width: 980px) 44vw, 42vw"
                    src={photo.src}
                  />
                </div>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="apex-vehicle-specs-title"
          className="apex-vehicle-specs"
        >
          <div className="apex-vehicle-section-heading">
            <div>
              <p className="demo-eyebrow">ILLUSTRATIVE DETAILS</p>
              <h2 id="apex-vehicle-specs-title">A sense of the specification.</h2>
            </div>
            <p>
              Values below are fictional sample data for the demonstration,
              not specifications for the photographed vehicles.
            </p>
          </div>
          <dl className="apex-vehicle-specs__grid">
            {vehicle.specifications.map((specification) => (
              <div
                className="apex-vehicle-specs__item"
                key={specification.label}
              >
                <dt>{specification.label}</dt>
                <dd>{specification.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          aria-labelledby="apex-vehicle-enquiry-title"
          className="apex-vehicle-enquiry"
        >
          <div>
            <p className="demo-eyebrow">CONTINUE EXPLORING</p>
            <h2 id="apex-vehicle-enquiry-title">
              Start with the vehicle that speaks to you.
            </h2>
          </div>
          <div className="apex-vehicle-enquiry__actions">
            <Link
              className="apex-button apex-button--light"
              href="/projects/apex-automotive#apex-contact"
            >
              Make an enquiry <span aria-hidden="true">↗</span>
            </Link>
            <Link
              className="apex-text-link"
              href="/projects/apex-automotive#apex-collection"
            >
              View all categories <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <p className="apex-vehicle-enquiry__note">
            The enquiry form is a browser-only demo and does not send or store
            submitted details.
          </p>
        </section>
      </main>

      <footer className="apex-footer">
        <Link className="apex-brand" href="/projects/apex-automotive">
          <span aria-hidden="true" className="apex-brand__mark">
            A
          </span>
          <span>
            <strong>APEX</strong>
            <small>AUTOMOTIVE</small>
          </span>
        </Link>
        <span>A fictional brand concept by ARCFORM DIGITAL.</span>
        <Link href="/projects/apex-automotive#apex-collection">
          All categories ↑
        </Link>
      </footer>
    </div>
  );
}
