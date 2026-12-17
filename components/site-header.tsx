const navigationItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          className="site-brand"
          href="#home"
          aria-label="ARCFORM DIGITAL home"
        >
          <span className="site-brand__mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" focusable="false">
              <path d="M6 28 17.5 7h1L30 28M11 19h14" />
            </svg>
          </span>
          <span className="site-brand__wordmark">
            <span className="site-brand__name">ARCFORM</span>
            <span className="site-brand__descriptor">DIGITAL</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <a className="site-nav__link" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-cta" href="#services">
          Explore services <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
