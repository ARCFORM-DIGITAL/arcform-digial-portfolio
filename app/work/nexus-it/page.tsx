import type { Metadata } from "next";
import ProjectCaseStudy from "@/components/project-case-study";
import ProjectPreview from "@/components/project-preview";

export const metadata: Metadata = {
  title: "NEXUS IT Case Study | ARCFORM DIGITAL",
  description:
    "A self-initiated support dashboard case study for NEXUS IT, a fictional IT management platform by ARCFORM DIGITAL.",
};

export default function NexusItCaseStudy() {
  return (
    <ProjectCaseStudy
      title="NEXUS IT"
      category="IT operations · Support dashboard"
      introduction="A practical support-workspace concept for a fictional IT team, bringing a sample ticket queue and people management into one interface."
      overview="NEXUS IT is a self-initiated dashboard demonstration by ARCFORM DIGITAL. It uses fictional workspace data to illustrate an overview, support-ticket workflow, and basic people-management interface."
      problem="The fictional brief is to give a small support team a central place to review incoming requests, understand ticket status, and manage sample workspace users."
      solution="I developed a responsive dashboard with sample overview counts, searchable and filterable tickets, editable ticket statuses, ticket creation, and a sample people view with add and deactivate interactions."
      features={[
        "Overview dashboard with counts based on sample tickets",
        "Ticket search plus status and priority filters",
        "Create tickets and update their status in the interface",
        "Search, add, and deactivate fictional workspace users",
      ]}
      technologies={["React", "Next.js", "TypeScript", "CSS", "Client-side state", "Dashboard UI"]}
      demoHref="/projects/nexus-it"
      preview={<ProjectPreview kind="dashboard" />}
    />
  );
}
