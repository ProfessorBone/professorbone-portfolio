import Seo from "./Seo";
import SiteLink from "./SiteLink";
import ProjectVideo from "./ProjectVideo";
import { SEO_ROUTES } from "../seoData";

const AGENTS = [
  ["THE BRIDGE", "Managing orchestrator", "Coordinates proposed work, routing and task continuity. The architecture separates coordination from the human authority that governs it."],
  ["LOCUS", "Knowledge infrastructure", "Explores persistent knowledge, entity relationships, provenance and retrieval across study sessions."],
  ["CRUCIBLE", "Learning & reflection", "Explores comprehension evaluation, mastery development and continuity between learning sessions."],
  ["VAULT", "Financial intelligence", "A design for retrieving and evaluating financial information with human review and bounded advisory responsibilities."],
  ["SIGNAL", "Research intake", "A role for finding external research and submitting it to a reviewable intake process."],
  ["FOUNDRY", "Synthesis", "A role for turning reviewed knowledge into architecture proposals and surfacing conflicts for resolution."],
  ["GAUGE", "Observability", "A role for measuring system behavior and reporting evidence without granting itself execution authority."],
  ["MEC", "Meta-Evaluation Checkpoint", "An oversight boundary designed to evaluate protected decisions before they can affect governed state."],
];

export default function Continuum({ setPage }) {
  return (
    <main className="ct-page" aria-labelledby="continuum-heading">
      <Seo {...SEO_ROUTES.continuum} />
      <SiteLink className="ct-back" to="projects#continuum" setPage={setPage}>Back to Portfolio</SiteLink>
      <section className="ct-hero">
        <div className="ct-hero-media"><ProjectVideo name="Continuum" prefix="ct" src="/continuum-bg.mp4" /><div className="ct-hero-overlay" /></div>
        <div className="ct-hero-content"><div className="ct-hero-badge">Governed agentic systems · Independent technical work</div><h1 id="continuum-heading" className="ct-hero-title">CONTINUUM</h1><p className="ct-hero-sub">Orchestration. Knowledge. Authority.</p></div>
      </section>
      <section className="ct-section ct-opener">
        <div className="ct-container ct-opener-grid">
          <div><div className="ct-section-label">// scope & status</div><h2 className="ct-section-title">A developing<br />systems architecture.</h2></div>
          <div className="ct-opener-body"><p>Continuum is my independent work on a multi-agent environment that connects orchestration, persistent knowledge, learning and governed action. It brings operational questions into systems design: who owns the task, what may each agent do, and how can a person inspect what happened?</p><p>The architecture assigns specialized roles and investigates provenance, observability, authorization and controlled execution. Components have been developed at different stages; the descriptions below explain architectural responsibilities and design intent.</p><p>Current production readiness, continuous uptime, failure-injection totals, knowledge graph metrics and complete enforcement have not been verified for this portfolio update. Local inference is an architectural interest; complete independence from cloud services is not established.</p></div>
        </div>
      </section>
      <section className="ct-section ct-agents-section" id="agent-manifest" aria-labelledby="agents-heading">
        <div className="ct-container"><div className="ct-section-label">// agent manifest</div><h2 id="agents-heading" className="ct-section-title">Specialized roles.<br />Explicit responsibilities.</h2><p className="ct-agents-intro">The architecture defines these roles. A role description does not establish that every capability is implemented or validated.</p><div className="ct-agents-grid">{AGENTS.map(([name, role, desc]) => <article key={name} className="ct-agent-card"><div className="ct-agent-accent" /><h3 className="ct-agent-name">{name}</h3><p className="ct-agent-role">{role}</p><p className="ct-agent-desc">{desc}</p></article>)}</div></div>
      </section>
      <section className="ct-section ct-gov-section">
        <div className="ct-container ct-gov-grid"><div className="ct-gov-body"><div className="ct-section-label">// governance architecture</div><h2 className="ct-section-title">Make authority<br />part of the design.</h2><p>The design explores capability authorization, reviewable memory writes, provenance records and oversight of protected decisions. A fail-closed principle asks protected work to stop when the required oversight is unavailable.</p><div className="ct-gov-callout">Design intent and demonstrated enforcement require separate evidence.</div><p>Input filtering, evaluation and event records are parts of the architecture. They do not establish absolute protection from injection, drift or unauthorized execution.</p><SiteLink className="text-link" to="research" setPage={setPage}>Explore related independent research</SiteLink></div><div className="ct-gov-rules">{[["Authorization", "Define permitted capabilities and the authority required to invoke them."], ["Observability", "Keep decisions and effects inspectable through records and evaluation."], ["Persistent knowledge", "Track sources, context and changes across sessions."], ["Human ownership", "Keep consequential decisions and changes in authority accountable to a person."]].map(([title, body]) => <div className="ct-gov-rule" key={title}><strong>{title}</strong>{body}</div>)}</div></div>
      </section>
      <section className="ct-section ct-tech-section"><div className="ct-container"><div className="ct-section-label">// selected technical history</div><h2 className="ct-section-title">Local systems.<br />Connected work.</h2><div className="ct-tech-grid">{[["Apple Silicon", "Desktop and portable hardware in the system’s technical history."], ["Ollama & local models", "Exploration of local inference and knowledge processing."], ["OpenClaw", "Agent runtime and plugin architecture work."], ["Obsidian", "Persistent study, architecture and research records."], ["Tailscale", "Connectivity between desktop and field environments."], ["Telegram", "A messaging interface explored for agent coordination."]].map(([name, detail]) => <div key={name} className="ct-tech-card"><h3 className="ct-tech-name">{name}</h3><p className="ct-tech-detail">{detail}</p></div>)}</div></div></section>
      <section className="ct-cta-section"><div className="ct-container" style={{ textAlign: "center" }}><h2 className="ct-cta-title">The architecture record</h2><p className="ct-cta-sub">Historical documentation is preserved as originally published. Its dated claims require separate verification.</p><a href="/CONTINUUM.pdf" className="ct-cta-btn" target="_blank" rel="noopener noreferrer">Read the historical architecture PDF</a></div></section>
      <section className="ct-closing-section"><div className="ct-container" style={{ textAlign: "center" }}><p className="ct-closing-line">A system that grows with the person building it.</p><div className="ct-closing-credit">Faheem Downs · Professor Bone Lab · Independent work</div></div></section>
    </main>
  );
}
