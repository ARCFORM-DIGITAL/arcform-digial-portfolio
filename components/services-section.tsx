import type { ReactNode } from "react";

type ServiceIconName = "website" | "design" | "maintenance" | "digital";

const services: {
  number: string;
  title: string;
  description: string;
  icon: ServiceIconName;
}[] = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive websites built around your business needs.",
    icon: "website",
  },
  {
    number: "02",
    title: "Website Design & UI/UX",
    description:
      "Clean, intuitive and user-friendly interfaces designed for a better experience.",
    icon: "design",
  },
  {
    number: "03",
    title: "Website Maintenance",
    description:
      "Updates, improvements, troubleshooting and ongoing support to keep your website running smoothly.",
    icon: "maintenance",
  },
  {
    number: "04",
    title: "Digital Solutions",
    description:
      "Practical digital tools and integrations that improve business processes.",
    icon: "digital",
  },
];

function ServiceIcon({ name }: { name: ServiceIconName }) {
  let graphic: ReactNode;

  switch (name) {
    case "website":
      graphic = (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M8 13h3m-3 3h6" />
        </>
      );
      break;
    case "design":
      graphic = (
        <>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M9 3v18m6-18v18M3 9h18M3 15h18" />
        </>
      );
      break;
    case "maintenance":
      graphic = (
        <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4l-4.1 4.1a2.1 2.1 0 1 0 3 3l4.1-4.1a5 5 0 0 0 6.4-6.4l-3.1 3.1-3-3 3.1-3.1Z" />
      );
      break;
    case "digital":
      graphic = (
        <>
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="m8.2 10.9 7.6-3.8m-7.6 6 7.6 3.8" />
        </>
      );
      break;
  }

  return (
    <svg
      className="service-card__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {graphic}
    </svg>
  );
}

export default function ServicesSection() {
  return (
    <section
      className="content-section services-section"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="section-heading">
        <p className="eyebrow">What we do</p>
        <h2 id="services-title">Digital solutions, made with intent.</h2>
        <p className="section-heading__description">
          Focused services for a stronger, more useful digital presence.
        </p>
      </div>

      <div className="service-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <div className="service-card__top">
              <span className="service-card__icon-wrap">
                <ServiceIcon name={service.icon} />
              </span>
              <span className="service-card__number">{service.number}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
