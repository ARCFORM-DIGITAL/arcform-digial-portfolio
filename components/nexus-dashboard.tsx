"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";

type TicketStatus = "Open" | "In progress" | "Resolved";
type TicketPriority = "Low" | "Normal" | "High" | "Urgent";
type DashboardView = "overview" | "tickets" | "team";

type Ticket = {
  id: string;
  subject: string;
  requester: string;
  department: string;
  priority: TicketPriority;
  status: TicketStatus;
  age: string;
  assignee: string;
};

type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: string;
  active: boolean;
};

const initialTickets: Ticket[] = [
  {
    id: "NX-1048",
    subject: "Unable to connect to office VPN",
    requester: "Olivia Martin",
    department: "Operations",
    priority: "High",
    status: "Open",
    age: "12 min ago",
    assignee: "Sam Lee",
  },
  {
    id: "NX-1047",
    subject: "New starter laptop setup",
    requester: "Thabo Ndlovu",
    department: "People",
    priority: "Normal",
    status: "In progress",
    age: "38 min ago",
    assignee: "Priya Patel",
  },
  {
    id: "NX-1046",
    subject: "Shared drive access request",
    requester: "Amara Jacobs",
    department: "Finance",
    priority: "Low",
    status: "Open",
    age: "1 hr ago",
    assignee: "Unassigned",
  },
  {
    id: "NX-1045",
    subject: "Video calls have no audio",
    requester: "Luca Williams",
    department: "Sales",
    priority: "Urgent",
    status: "In progress",
    age: "2 hrs ago",
    assignee: "Sam Lee",
  },
  {
    id: "NX-1044",
    subject: "Password reset for design account",
    requester: "Zanele Botha",
    department: "Design",
    priority: "Normal",
    status: "Resolved",
    age: "Yesterday",
    assignee: "Priya Patel",
  },
  {
    id: "NX-1043",
    subject: "Printer queue is paused",
    requester: "Noah Smith",
    department: "Operations",
    priority: "Low",
    status: "Resolved",
    age: "Yesterday",
    assignee: "Sam Lee",
  },
];

const initialTeam: TeamMember[] = [
  { id: "u-1", name: "Sam Lee", email: "sam.lee@example.com", role: "IT Lead", active: true },
  { id: "u-2", name: "Priya Patel", email: "priya.patel@example.com", role: "Support Specialist", active: true },
  { id: "u-3", name: "Olivia Martin", email: "olivia.martin@example.com", role: "Requester", active: true },
  { id: "u-4", name: "Thabo Ndlovu", email: "thabo.ndlovu@example.com", role: "Requester", active: true },
];

const navigation: Array<{ id: DashboardView; label: string; glyph: string }> = [
  { id: "overview", label: "Overview", glyph: "◫" },
  { id: "tickets", label: "Tickets", glyph: "▤" },
  { id: "team", label: "People", glyph: "◉" },
];

const statusOptions: TicketStatus[] = ["Open", "In progress", "Resolved"];
const priorityOptions: TicketPriority[] = ["Low", "Normal", "High", "Urgent"];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function NexusDashboard() {
  const [tickets, setTickets] = useState(initialTickets);
  const [team, setTeam] = useState(initialTeam);
  const [activeView, setActiveView] = useState<DashboardView>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [ticketSearch, setTicketSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [priorityFilter, setPriorityFilter] = useState("All priorities");
  const [teamSearch, setTeamSearch] = useState("");
  const [ticketFormOpen, setTicketFormOpen] = useState(false);
  const [userFormOpen, setUserFormOpen] = useState(false);

  const filteredTickets = useMemo(() => {
    const query = ticketSearch.trim().toLowerCase();
    return tickets.filter((ticket) => {
      const matchesQuery =
        !query ||
        [ticket.id, ticket.subject, ticket.requester, ticket.department]
          .some((value) => value.toLowerCase().includes(query));
      const matchesStatus = statusFilter === "All statuses" || ticket.status === statusFilter;
      const matchesPriority =
        priorityFilter === "All priorities" || ticket.priority === priorityFilter;
      return matchesQuery && matchesStatus && matchesPriority;
    });
  }, [priorityFilter, statusFilter, ticketSearch, tickets]);

  const filteredTeam = useMemo(() => {
    const query = teamSearch.trim().toLowerCase();
    return team.filter(
      (member) =>
        !query ||
        member.name.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query) ||
        member.role.toLowerCase().includes(query),
    );
  }, [team, teamSearch]);

  const openCount = tickets.filter((ticket) => ticket.status === "Open").length;
  const progressCount = tickets.filter((ticket) => ticket.status === "In progress").length;
  const resolvedCount = tickets.filter((ticket) => ticket.status === "Resolved").length;
  const urgentCount = tickets.filter(
    (ticket) => ticket.priority === "Urgent" && ticket.status !== "Resolved",
  ).length;

  function updateTicketStatus(id: string, status: TicketStatus) {
    setTickets((current) =>
      current.map((ticket) => (ticket.id === id ? { ...ticket, status } : ticket)),
    );
  }

  function createTicket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = String(formData.get("subject") ?? "").trim();
    const requester = String(formData.get("requester") ?? "").trim();
    const department = String(formData.get("department") ?? "").trim();
    const priorityValue = String(formData.get("priority") ?? "Normal");
    const priority = priorityOptions.find((option) => option === priorityValue) ?? "Normal";
    const numericId = Math.max(
      ...tickets.map((ticket) => Number(ticket.id.replace("NX-", ""))),
      1048,
    ) + 1;

    setTickets((current) => [
      {
        id: `NX-${numericId}`,
        subject,
        requester,
        department,
        priority,
        status: "Open",
        age: "Just now",
        assignee: "Unassigned",
      },
      ...current,
    ]);
    setTicketFormOpen(false);
    setActiveView("tickets");
    event.currentTarget.reset();
  }

  function addTeamMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const role = String(formData.get("role") ?? "Requester");

    setTeam((current) => [
      ...current,
      { id: `u-${Date.now()}`, name, email, role, active: true },
    ]);
    setUserFormOpen(false);
    event.currentTarget.reset();
  }

  function switchView(view: DashboardView) {
    setActiveView(view);
    setMobileNavOpen(false);
    setTicketFormOpen(false);
    setUserFormOpen(false);
  }

  return (
    <div className="nexus-app">
      <aside className={`nexus-sidebar${mobileNavOpen ? " is-open" : ""}`}>
        <a aria-label="NEXUS IT dashboard" className="nexus-brand" href="#nexus-home">
          <span className="nexus-brand__mark" aria-hidden="true">N</span>
          <span><strong>NEXUS</strong><small>IT MANAGEMENT</small></span>
        </a>
        <div className="nexus-sidebar__label">WORKSPACE</div>
        <nav aria-label="Dashboard navigation" className="nexus-sidebar__nav">
          {navigation.map((item) => (
            <button
              aria-current={activeView === item.id ? "page" : undefined}
              className={activeView === item.id ? "is-active" : ""}
              key={item.id}
              onClick={() => switchView(item.id)}
              type="button"
            >
              <span aria-hidden="true">{item.glyph}</span>
              {item.label}
              {item.id === "tickets" && <small>{openCount}</small>}
            </button>
          ))}
        </nav>
        <div className="nexus-sidebar__bottom">
          <div className="nexus-sidebar__sample">
            <span aria-hidden="true">i</span>
            <p>All workspace content is fictional sample data.</p>
          </div>
          <Link href="/#projects">← Back to ARCFORM</Link>
        </div>
      </aside>

      <div className="nexus-main" id="nexus-home">
        <header className="nexus-topbar">
          <button
            aria-expanded={mobileNavOpen}
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            className="nexus-menu-toggle"
            onClick={() => setMobileNavOpen((open) => !open)}
            type="button"
          >
            <span aria-hidden="true">{mobileNavOpen ? "×" : "☰"}</span>
          </button>
          <div className="nexus-breadcrumb">
            <span>Workspace</span><span aria-hidden="true">/</span>
            <strong>{navigation.find((item) => item.id === activeView)?.label}</strong>
          </div>
          <div className="nexus-topbar__right">
            <span className="nexus-demo-chip"><i /> DEMO MODE</span>
            <span className="nexus-topbar__avatar" aria-label="Sample user, Sam Lee">SL</span>
          </div>
        </header>

        <main className="nexus-content" id="nexus-content">
          <div className="nexus-page-heading">
            <div>
              <p className="nexus-eyebrow">NEXUS IT · SAMPLE WORKSPACE</p>
              <h1>
                {activeView === "overview"
                  ? "Good morning, Sam."
                  : activeView === "tickets"
                    ? "Support tickets"
                    : "People"}
              </h1>
              <p>
                {activeView === "overview"
                  ? "A clear view of your sample support operation."
                  : activeView === "tickets"
                    ? "Search, filter and update the fictional support queue."
                    : "Manage sample workspace members and access."}
              </p>
            </div>
            {activeView !== "team" && (
              <button
                className="nexus-primary-button"
                onClick={() => setTicketFormOpen(true)}
                type="button"
              >
                <span aria-hidden="true">+</span> Create ticket
              </button>
            )}
            {activeView === "team" && (
              <button
                className="nexus-primary-button"
                onClick={() => setUserFormOpen(true)}
                type="button"
              >
                <span aria-hidden="true">+</span> Add person
              </button>
            )}
          </div>

          {ticketFormOpen && (
            <section aria-labelledby="nexus-new-ticket-title" className="nexus-form-panel">
              <div className="nexus-form-panel__heading">
                <div>
                  <p className="nexus-eyebrow">NEW SAMPLE REQUEST</p>
                  <h2 id="nexus-new-ticket-title">Create a ticket</h2>
                </div>
                <button aria-label="Close new ticket form" onClick={() => setTicketFormOpen(false)} type="button">×</button>
              </div>
              <form className="nexus-form-grid" onSubmit={createTicket}>
                <label className="nexus-form-grid__wide">
                  Subject
                  <input name="subject" placeholder="Briefly describe the issue" required />
                </label>
                <label>
                  Requester
                  <input name="requester" placeholder="Sample requester name" required />
                </label>
                <label>
                  Department
                  <select defaultValue="" name="department" required>
                    <option disabled value="">Select department</option>
                    <option>Operations</option><option>Finance</option><option>People</option>
                    <option>Design</option><option>Sales</option>
                  </select>
                </label>
                <label>
                  Priority
                  <select defaultValue="Normal" name="priority">
                    {priorityOptions.map((priority) => <option key={priority}>{priority}</option>)}
                  </select>
                </label>
                <div className="nexus-form-grid__actions">
                  <button className="nexus-secondary-button" onClick={() => setTicketFormOpen(false)} type="button">Cancel</button>
                  <button className="nexus-primary-button" type="submit">Add sample ticket</button>
                </div>
              </form>
            </section>
          )}

          {userFormOpen && (
            <section aria-labelledby="nexus-add-user-title" className="nexus-form-panel">
              <div className="nexus-form-panel__heading">
                <div>
                  <p className="nexus-eyebrow">WORKSPACE ACCESS</p>
                  <h2 id="nexus-add-user-title">Add a sample person</h2>
                </div>
                <button aria-label="Close add person form" onClick={() => setUserFormOpen(false)} type="button">×</button>
              </div>
              <form className="nexus-form-grid" onSubmit={addTeamMember}>
                <label>
                  Full name
                  <input autoComplete="off" name="name" placeholder="Jordan Taylor" required />
                </label>
                <label>
                  Email address
                  <input autoComplete="off" name="email" placeholder="jordan@example.com" required type="email" />
                </label>
                <label>
                  Role
                  <select defaultValue="Requester" name="role">
                    <option>Requester</option><option>Support Specialist</option><option>IT Lead</option>
                  </select>
                </label>
                <div className="nexus-form-grid__actions">
                  <button className="nexus-secondary-button" onClick={() => setUserFormOpen(false)} type="button">Cancel</button>
                  <button className="nexus-primary-button" type="submit">Add sample person</button>
                </div>
              </form>
            </section>
          )}

          {activeView === "overview" && (
            <>
              <section aria-label="Sample ticket statistics" className="nexus-stat-grid">
                <article className="nexus-stat-card">
                  <span className="nexus-stat-card__icon nexus-stat-card__icon--blue">▤</span>
                  <p>Open tickets <span>Sample data</span></p>
                  <strong>{openCount}</strong>
                  <small>Needs attention</small>
                </article>
                <article className="nexus-stat-card">
                  <span className="nexus-stat-card__icon nexus-stat-card__icon--amber">◷</span>
                  <p>In progress <span>Sample data</span></p>
                  <strong>{progressCount}</strong>
                  <small>Being worked on</small>
                </article>
                <article className="nexus-stat-card">
                  <span className="nexus-stat-card__icon nexus-stat-card__icon--green">✓</span>
                  <p>Resolved <span>Sample data</span></p>
                  <strong>{resolvedCount}</strong>
                  <small>Completed requests</small>
                </article>
                <article className="nexus-stat-card">
                  <span className="nexus-stat-card__icon nexus-stat-card__icon--red">!</span>
                  <p>Urgent <span>Sample data</span></p>
                  <strong>{urgentCount}</strong>
                  <small>Unresolved priority items</small>
                </article>
              </section>
              <div className="nexus-overview-grid">
                <section aria-labelledby="nexus-recent-title" className="nexus-panel nexus-recent">
                  <div className="nexus-panel__heading">
                    <div><h2 id="nexus-recent-title">Recent tickets</h2><p>Latest activity in this sample queue</p></div>
                    <button className="nexus-link-button" onClick={() => switchView("tickets")} type="button">
                      View all <span aria-hidden="true">→</span>
                    </button>
                  </div>
                  <TicketTable
                    compact
                    onStatusChange={updateTicketStatus}
                    tickets={tickets.slice(0, 4)}
                  />
                </section>
                <section aria-labelledby="nexus-queue-title" className="nexus-panel nexus-queue">
                  <div className="nexus-panel__heading">
                    <div><h2 id="nexus-queue-title">Queue snapshot</h2><p>Sample tickets by status</p></div>
                  </div>
                  <div className="nexus-queue__bar" aria-label={`${openCount} open, ${progressCount} in progress, ${resolvedCount} resolved`}>
                    <span style={{ flex: Math.max(openCount, 0.1) }} />
                    <span style={{ flex: Math.max(progressCount, 0.1) }} />
                    <span style={{ flex: Math.max(resolvedCount, 0.1) }} />
                  </div>
                  <ul className="nexus-queue__legend">
                    <li><i className="is-open" />Open <strong>{openCount}</strong></li>
                    <li><i className="is-progress" />In progress <strong>{progressCount}</strong></li>
                    <li><i className="is-resolved" />Resolved <strong>{resolvedCount}</strong></li>
                  </ul>
                  <div className="nexus-queue__footnote">
                    <span aria-hidden="true">↗</span>
                    <p>Counts update as ticket statuses change.</p>
                  </div>
                </section>
              </div>
            </>
          )}

          {activeView === "tickets" && (
            <section aria-labelledby="nexus-ticket-list-title" className="nexus-panel nexus-ticket-panel">
              <div className="nexus-panel__heading">
                <div>
                  <h2 id="nexus-ticket-list-title">All tickets <span>{filteredTickets.length}</span></h2>
                  <p>Every row uses fictional sample data.</p>
                </div>
              </div>
              <div className="nexus-table-toolbar">
                <label className="nexus-search">
                  <span aria-hidden="true">⌕</span>
                  <input
                    onChange={(event) => setTicketSearch(event.target.value)}
                    placeholder="Search tickets..."
                    type="search"
                    value={ticketSearch}
                  />
                </label>
                <label className="nexus-filter">
                  <span className="visually-hidden">Filter by status</span>
                  <select onChange={(event) => setStatusFilter(event.target.value)} value={statusFilter}>
                    <option>All statuses</option>
                    {statusOptions.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </label>
                <label className="nexus-filter">
                  <span className="visually-hidden">Filter by priority</span>
                  <select onChange={(event) => setPriorityFilter(event.target.value)} value={priorityFilter}>
                    <option>All priorities</option>
                    {priorityOptions.map((priority) => <option key={priority}>{priority}</option>)}
                  </select>
                </label>
              </div>
              <TicketTable onStatusChange={updateTicketStatus} tickets={filteredTickets} />
              {filteredTickets.length === 0 && (
                <p className="nexus-empty-state">No sample tickets match those filters.</p>
              )}
            </section>
          )}

          {activeView === "team" && (
            <section aria-labelledby="nexus-team-title" className="nexus-panel nexus-team-panel">
              <div className="nexus-panel__heading">
                <div>
                  <h2 id="nexus-team-title">Workspace people <span>{team.length}</span></h2>
                  <p>Sample user records · changes stay in this page session</p>
                </div>
              </div>
              <div className="nexus-table-toolbar">
                <label className="nexus-search">
                  <span aria-hidden="true">⌕</span>
                  <input
                    onChange={(event) => setTeamSearch(event.target.value)}
                    placeholder="Search people..."
                    type="search"
                    value={teamSearch}
                  />
                </label>
              </div>
              <div className="nexus-table-scroll">
                <table className="nexus-table nexus-people-table">
                  <thead><tr><th>Person</th><th>Role</th><th>Status</th><th>Access</th></tr></thead>
                  <tbody>
                    {filteredTeam.map((member) => (
                      <tr key={member.id}>
                        <td>
                          <div className="nexus-person">
                            <span className="nexus-person__avatar">{initials(member.name)}</span>
                            <span><strong>{member.name}</strong><small>{member.email}</small></span>
                          </div>
                        </td>
                        <td>{member.role}</td>
                        <td><span className={`nexus-user-status${member.active ? " is-active" : ""}`}>{member.active ? "Active" : "Inactive"}</span></td>
                        <td>
                          <button
                            aria-label={`${member.active ? "Deactivate" : "Activate"} ${member.name}`}
                            className="nexus-table-action"
                            onClick={() => setTeam((current) => current.map((person) => person.id === member.id ? { ...person, active: !person.active } : person))}
                            type="button"
                          >
                            {member.active ? "Deactivate" : "Activate"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredTeam.length === 0 && <p className="nexus-empty-state">No sample people found.</p>}
              </div>
            </section>
          )}

          <footer className="nexus-footer">
            <span>NEXUS IT · FICTIONAL PRODUCT CONCEPT BY ARCFORM DIGITAL</span>
            <span>Sample data only — no real tickets or users.</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

function TicketTable({
  tickets,
  onStatusChange,
  compact = false,
}: {
  tickets: Ticket[];
  onStatusChange: (id: string, status: TicketStatus) => void;
  compact?: boolean;
}) {
  return (
    <div className={`nexus-table-scroll${compact ? " is-compact" : ""}`}>
      <table className="nexus-table">
        <thead>
          <tr>
            <th>Ticket</th><th>Requester</th><th>Priority</th><th>Status</th>
            {!compact && <th>Updated</th>}
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>
                <div className="nexus-ticket-name">
                  <strong>{ticket.subject}</strong>
                  <small>{ticket.id} · {ticket.department}</small>
                </div>
              </td>
              <td>
                <div className="nexus-requester">
                  <span>{initials(ticket.requester)}</span>{ticket.requester}
                </div>
              </td>
              <td><span className={`nexus-priority is-${ticket.priority.toLowerCase()}`}>{ticket.priority}</span></td>
              <td>
                <label className="nexus-status-select">
                  <span className="visually-hidden">Update status for {ticket.id}</span>
                  <select
                    className={`is-${ticket.status.toLowerCase().replace(" ", "-")}`}
                    onChange={(event) => {
                      const status = statusOptions.find(
                        (option) => option === event.target.value,
                      );
                      if (status) onStatusChange(ticket.id, status);
                    }}
                    value={ticket.status}
                  >
                    {statusOptions.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </label>
              </td>
              {!compact && <td className="nexus-ticket-age">{ticket.age}<small>Assigned: {ticket.assignee}</small></td>}
            </tr>
          ))}
        </tbody>
      </table>
      {tickets.length === 0 && <p className="nexus-empty-state">No tickets to show yet.</p>}
    </div>
  );
}
