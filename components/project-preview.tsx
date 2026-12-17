export type ProjectPreviewKind = "automotive" | "commerce" | "dashboard";

export default function ProjectPreview({ kind }: { kind: ProjectPreviewKind }) {
  if (kind === "automotive") {
    return (
      <div className="project-preview project-preview--business" aria-hidden="true">
        <div className="business-preview">
          <div className="business-preview__nav">
            <span className="business-preview__brand">APEX AUTOMOTIVE</span>
            <span className="business-preview__nav-links">Collection&nbsp;&nbsp; About</span>
          </div>
          <div className="business-preview__hero">
            <span>A SOUTH AFRICAN AUTOMOTIVE CONCEPT</span>
            <strong>A better way<br />to find your drive.</strong>
            <i />
          </div>
          <div className="business-preview__footer">
            <span>Explore</span><span>Discover</span><span>Enquire</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "commerce") {
    return (
      <div className="project-preview project-preview--commerce" aria-hidden="true">
        <div className="vanta-preview">
          <div className="vanta-preview__header"><strong>VANTA®</strong><span>CAPSULE 01&nbsp;&nbsp; SHOP&nbsp;&nbsp; BAG 02</span></div>
          <div className="vanta-preview__title"><span>THE CORE COLLECTION</span><strong>Everyday,<br />reconsidered.</strong></div>
          <div className="vanta-preview__items">
            <i /><i /><i />
          </div>
          <div className="vanta-preview__caption">Six concepts. One considered identity.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview project-preview--dashboard" aria-hidden="true">
      <div className="dashboard-preview">
        <aside className="dashboard-preview__sidebar">
          <span className="dashboard-preview__logo" />
          <i /><i /><i />
        </aside>
        <div className="dashboard-preview__main">
          <div className="dashboard-preview__heading">
            <span>NEXUS IT · Overview</span><i>+ New ticket</i>
          </div>
          <div className="nexus-preview__stats"><i>Open <b>02</b></i><i>In progress <b>02</b></i><i>Resolved <b>02</b></i></div>
          <div className="ticket-row"><span><i /> VPN connection issue</span><b>Open</b></div>
          <div className="ticket-row"><span><i /> New starter laptop</span><b className="ticket-row__progress">In progress</b></div>
        </div>
      </div>
    </div>
  );
}
