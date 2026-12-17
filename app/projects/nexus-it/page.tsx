import type { Metadata } from "next";
import DemoProjectNotice from "@/components/demo-project-notice";
import NexusDashboard from "@/components/nexus-dashboard";

export const metadata: Metadata = {
  title: "NEXUS IT — ARCFORM DIGITAL Demonstration",
  description:
    "Explore a fictional IT management dashboard concept with interactive tickets, status filters and sample user management.",
};

export default function NexusItPage() {
  return (
    <div className="demo-site nexus-site">
      <a className="demo-skip-link" href="#nexus-content">Skip to content</a>
      <DemoProjectNotice />
      <NexusDashboard />
    </div>
  );
}
