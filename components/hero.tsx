import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          Web development <span className="eyebrow__divider">/</span> Digital
          solutions
        </p>

        <h1 id="hero-title">
          Digital experiences.
          <span>Built with purpose.</span>
        </h1>

        <p className="hero__description">
          We design and develop modern websites and digital solutions that help
          businesses establish their online presence and grow.
        </p>

        <div className="hero__actions">
          <a className="button button--primary" href="#projects">
            Explore Our Work <span aria-hidden="true">↗</span>
          </a>
          <Link className="button button--text" href="/contact">
            Let&apos;s Talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="hero-art__grid" />
        <div className="hero-art__geometry">
          <div className="hero-art__orbit hero-art__orbit--outer" />
          <div className="hero-art__orbit hero-art__orbit--inner" />
          <div className="hero-art__core">
            <span className="hero-art__core-mark">A</span>
          </div>
        </div>
        <span className="hero-art__label">
          <span className="hero-art__label-line" />
          ARCFORM DIGITAL <span>—</span> WEB &amp; DIGITAL
        </span>
      </div>
    </section>
  );
}
