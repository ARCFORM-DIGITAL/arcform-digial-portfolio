import Link from "next/link";
import ProjectPreview, { type ProjectPreviewKind } from "@/components/project-preview";

type Project = {
  caseStudyHref: string;
  demoHref: string;
  title: string;
  description: string;
  technologies: string[];
  preview: ProjectPreviewKind;
  note: string;
};

const projects: Project[] = [
  {
    caseStudyHref: "/work/apex-automotive",
    demoHref: "/projects/apex-automotive",
    title: "Apex Automotive",
    description:
      "A premium website concept for a fictional South African automotive business, with a sample vehicle gallery and enquiry flow.",
    technologies: ["React", "Next.js", "Responsive design"],
    preview: "automotive",
    note: "Fictional South African business",
  },
  {
    caseStudyHref: "/work/vanta",
    demoHref: "/projects/vanta",
    title: "VANTA",
    description:
      "A fictional premium streetwear capsule with six coordinated styles, dedicated product pages, a sample cart and simulated checkout.",
    technologies: ["React", "State management", "E-commerce UI"],
    preview: "commerce",
    note: "Fictional streetwear concept · no products sold",
  },
  {
    caseStudyHref: "/work/nexus-it",
    demoHref: "/projects/nexus-it",
    title: "NEXUS IT",
    description:
      "A fictional IT support workspace for searching tickets, updating status, creating requests and managing sample users.",
    technologies: ["React", "Data handling", "Dashboard UI"],
    preview: "dashboard",
    note: "Fictional IT management platform",
  },
];

export default function ProjectsSection() {
  return (
    <section
      className="content-section projects-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section-heading">
        <p className="eyebrow">Selected demonstrations</p>
        <h2 id="projects-title">Ideas, explored through digital work.</h2>
        <p className="section-heading__description">
          Fictional, self-initiated demonstrations by ARCFORM DIGITAL. Explore
          each project to try its key interactions.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.caseStudyHref}>
            <ProjectPreview kind={project.preview} />

            <div className="project-card__content">
              <p className="project-card__type">Interactive demonstration</p>
              <h3>{project.title}</h3>
              <p className="project-card__note">{project.note}</p>
              <p className="project-card__description">{project.description}</p>

              <div className="project-card__technology-block">
                <h4>Skills explored</h4>
                <ul className="project-card__technologies">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>

              <div className="project-card__actions">
                <Link className="project-card__case-link" href={project.caseStudyHref}>
                  Case study <span aria-hidden="true">↗</span>
                </Link>
                <Link className="project-card__demo-link" href={project.demoHref}>
                  Live demo <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
