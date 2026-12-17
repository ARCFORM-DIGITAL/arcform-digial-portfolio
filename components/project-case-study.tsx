import Link from "next/link";
import type { ReactNode } from "react";

type ProjectCaseStudyProps = {
  title: string;
  category: string;
  introduction: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  demoHref: string;
  preview: ReactNode;
};

export default function ProjectCaseStudy({
  title,
  category,
  introduction,
  overview,
  problem,
  solution,
  features,
  technologies,
  demoHref,
  preview,
}: ProjectCaseStudyProps) {
  return (
    <main className="case-study" id="case-study-main">
      <a className="case-study__skip" href="#case-study-content">Skip to case study</a>
      <header className="case-study__header">
        <Link aria-label="ARCFORM DIGITAL home" className="case-study__brand" href="/">
          <span className="case-study__brand-mark" aria-hidden="true">A</span>
          <span><strong>ARCFORM</strong><small>DIGITAL</small></span>
        </Link>
        <Link className="case-study__back" href="/#projects">
          <span aria-hidden="true">←</span> All projects
        </Link>
      </header>

      <div className="case-study__content" id="case-study-content">
        <section aria-labelledby="case-study-title" className="case-study__hero">
          <div className="case-study__hero-copy">
            <p className="case-study__eyebrow">
              <span aria-hidden="true" />
              Self-initiated demonstration project
            </p>
            <p className="case-study__category">{category}</p>
            <h1 id="case-study-title">{title}</h1>
            <p className="case-study__introduction">{introduction}</p>
            <div className="case-study__actions">
              <Link className="case-study__button case-study__button--primary" href={demoHref}>
                Explore interactive demo <span aria-hidden="true">↗</span>
              </Link>
              <Link className="case-study__button case-study__button--secondary" href="/#projects">
                Return to portfolio
              </Link>
            </div>
          </div>

          <figure className="case-study__visual">
            <div className="case-study__browser">
              <div aria-hidden="true" className="case-study__browser-bar">
                <span /><span /><span />
                <small>ARCFORM DIGITAL / CONCEPT PREVIEW</small>
              </div>
              <div className="case-study__preview">{preview}</div>
            </div>
            <figcaption>
              Visual preview of the fictional project concept. Sample interface only.
            </figcaption>
          </figure>
        </section>

        <div aria-label="Project details" className="case-study__facts">
          <div><span>Project type</span><strong>Self-initiated demonstration</strong></div>
          <div><span>Scope</span><strong>Responsive web experience</strong></div>
          <div><span>Created by</span><strong>ARCFORM DIGITAL</strong></div>
        </div>

        <section aria-labelledby="case-study-overview" className="case-study__overview">
          <div>
            <p className="case-study__section-label">01 / Project overview</p>
            <h2 id="case-study-overview">A concept shaped around a clear digital experience.</h2>
          </div>
          <p>{overview}</p>
        </section>

        <section aria-label="Project brief and approach" className="case-study__approach">
          <article className="case-study__approach-card">
            <p className="case-study__section-label">02 / The problem</p>
            <h2>A fictional business need.</h2>
            <p>{problem}</p>
          </article>
          <article className="case-study__approach-card case-study__approach-card--solution">
            <p className="case-study__section-label">03 / The solution</p>
            <h2>An interactive concept.</h2>
            <p>{solution}</p>
          </article>
        </section>

        <section aria-labelledby="case-study-features" className="case-study__features">
          <div className="case-study__section-heading">
            <div>
              <p className="case-study__section-label">04 / Main features</p>
              <h2 id="case-study-features">Designed to be explored.</h2>
            </div>
            <p>Every item below belongs to this fictional demonstration experience.</p>
          </div>
          <ul className="case-study__feature-list">
            {features.map((feature, index) => (
              <li key={feature}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{feature}</strong>
                <span aria-hidden="true">↗</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="case-study-tech" className="case-study__technologies">
          <div>
            <p className="case-study__section-label">05 / Technologies</p>
            <h2 id="case-study-tech">Tools behind the concept.</h2>
          </div>
          <ul>
            {technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </section>

        <section aria-labelledby="case-study-next" className="case-study__next">
          <div>
            <p className="case-study__section-label">Continue exploring</p>
            <h2 id="case-study-next">See the interface in action.</h2>
            <p>
              This is a self-initiated demonstration, not client work. The interactive
              version uses fictional content and does not submit real requests or payments.
            </p>
          </div>
          <div className="case-study__next-actions">
            <Link className="case-study__button case-study__button--primary" href={demoHref}>
              Open live demo <span aria-hidden="true">↗</span>
            </Link>
            <Link className="case-study__back" href="/#projects">
              <span aria-hidden="true">←</span> Back to ARCFORM DIGITAL
            </Link>
          </div>
        </section>
      </div>
      <footer className="case-study__footer">
        <Link href="/" aria-label="ARCFORM DIGITAL home">ARCFORM DIGITAL</Link>
        <span>Self-initiated demonstration · Fictional project</span>
        <Link href="/#projects">Portfolio <span aria-hidden="true">↗</span></Link>
      </footer>
    </main>
  );
}
