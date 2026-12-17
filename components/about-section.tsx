export default function AboutSection() {
  return (
    <section
      className="content-section about-section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="section-heading">
        <p className="eyebrow">About the studio</p>
        <h2 id="about-title">A considered approach to digital.</h2>
      </div>

      <div className="about-section__content">
        <div className="about-section__copy">
          <p>
            ARCFORM DIGITAL is a web development and digital solutions brand
            founded by Kyle Stirling.
          </p>
          <p>
            As founder and developer, Kyle brings a practical, detail-focused
            perspective to building useful digital experiences. The studio is
            guided by clear thinking, considered design, and dependable
            development.
          </p>
        </div>

        <aside className="founder-card" aria-label="Studio founder">
          <span className="founder-card__label">Founder &amp; developer</span>
          <strong>Kyle Stirling</strong>
          <span className="founder-card__brand">ARCFORM DIGITAL</span>
          <span className="founder-card__mark" aria-hidden="true">
            A
          </span>
        </aside>
      </div>
    </section>
  );
}
