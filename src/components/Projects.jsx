import Seo from "./Seo";
import SiteLink from "./SiteLink";
import { SEO_ROUTES } from "../seoData";

const INDEX = [["nafisah-downs", "nafisahdowns.com"], ["ups", "UPS"], ["aegis", "AEGIS"], ["continuum", "Continuum"], ["crc", "CRC Research"], ["newark-ai", "Newark AI"], ["additional-work", "Additional work"]];

function CaseStudy({ id, title, category, status, lead, image, children }) {
  return <article className="pb-card proj-feature frosted-card frosted-row" id={id} aria-labelledby={`${id}-heading`}>
    <div className="project-summary frosted-card-heading">
      <div className="card-label">{category}</div>
      {image && <img className="proj-logo" src={image} alt="" loading="lazy" />}
      <div className={`proj-status ${status === "Paused" ? "proj-status-paused" : "proj-status-live"}`}>{status}</div>
      <h2 className="proj-feature-title" id={`${id}-heading`}>{title}</h2>
      <p className="proj-lead">{lead}</p>
    </div>
    <div className="proj-body">{children}</div>
  </article>;
}

export default function Projects({ setPage }) {
  return (
    <main className="inner-section frosted-page portfolio-page" aria-labelledby="projects-heading">
      <Seo {...SEO_ROUTES.projects} />
      <header className="frosted-card frosted-header">
        <div className="section-tag">Selected experience & work</div>
        <h1 className="section-heading" id="projects-heading">Portfolio</h1>
        <p className="portfolio-intro">Applied projects, operational leadership, technical systems and independent research. Each has its own scope, evidence and stage of development.</p>
        <nav className="section-index" aria-label="Portfolio case studies">{INDEX.map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}</nav>
      </header>
      <div className="projects-grid">
        <CaseStudy id="nafisah-downs" title="nafisahdowns.com" category="Applied AI & business development" status="Live website · Owner-reported outcomes" lead="Translating a practitioner's business needs into a professional online presence through AI-assisted development.">
          <h3>The business need</h3>
          <p>Nafisah was establishing Substance Abuse Professional services for people in safety-sensitive occupations who needed evaluations following positive drug screenings. She needed a professional online presence that could help prospective clients find her practice.</p>
          <h3>My contribution</h3>
          <p>I directed AI-assisted website development, translating stakeholder needs into a practical public-facing platform. The website addresses visibility and client acquisition; AEGIS grew from related administrative and practice-management needs.</p>
          <h3>Reported outcome</h3>
          <p>I report that the website began attracting clients shortly after launch. It has subsequently evolved into a broader professional platform supporting AI-related case studies and career positioning. These are owner-reported outcomes; no independently measured acquisition or financial results are presented.</p>
          <a className="text-link" href="https://nafisahdowns.com" target="_blank" rel="noopener noreferrer">Visit Nafisah’s professional website <span className="sr-only">(opens in a new tab)</span></a>
        </CaseStudy>
        <CaseStudy id="ups" title="UPS" category="Automated logistics & workforce transition" status="Professional experience · Industrial automation" lead="Supervision, technical preparation and workforce transition at the Secaucus hub’s automated Tilt Tray small-sort operation.">
          <h3>Preparing for the transition</h3>
          <p>UPS replaced a longstanding manual small-sort operation with a major automated Tilt Tray system. I report that I was one of five supervisors selected for technical backgrounds while the system was still under construction. Months of technical instruction prepared us for the transition. I also trained personnel from the corporate office on the new system.</p>
          <h3>Operational responsibilities</h3>
          <p>My responsibilities included the gradual introduction of employees from the legacy operation, supervision of approximately 18–20 people in automated small sort and approximately 15 in outbound loading. The work included performance analysis, resource management, productivity and accuracy standards, safety inspections, policy implementation, training and cross-training.</p>
          <h3>What the human transition taught me</h3>
          <p>Employees brought different levels of readiness. Some embraced the change; others, including some long-tenured employees, were hesitant. Frontline package handlers still performed manual bagging and material handling. Their competency needs differed from the technical and supervisory roles.</p>
          <p>This was industrial automation and operational leadership experience. It informs my developing approach to role-specific learning and human-centered technology adoption.</p>
          <SiteLink className="text-link" to="about#approach" setPage={setPage}>Explore my approach to AI adoption</SiteLink>
        </CaseStudy>
        <CaseStudy id="aegis" title="AEGIS" category="AI-assisted practice management" status="Paused" image="/aegis-logo.png" lead="An engineering project conceived to help Nafisah with the administrative demands of her professional practice.">
          <h3>From practice needs to system design</h3>
          <p>Initially conceived as an Electronic Health Record system, AEGIS became better understood as an AI-assisted Practice Management System. Its scope includes practice administration, intake, workflow management and payments, with human oversight and privacy boundaries.</p>
          <h3>Architecture and implementation</h3>
          <p>Early application work covered intake, client guidance, administrative review and payments. Application features, runtime components and governance controls reached different stages. The architecture assigns coordination to Pepper, preparation of artifacts for human review to Mantis, compliance findings to Okoye, and systems intelligence to Shuri. MEC is the proposed evaluation boundary before admissible outputs reach the practitioner’s Decision Queue.</p>
          <p>These describe architectural responsibilities and developing components. The project remains Paused. An end-to-end tested implementation, production clinical deployment, regulatory compliance and demonstrated practice outcomes have not been established here.</p>
          <h3>How AEGIS informed CRC</h3>
          <p>Questions about agents such as Mantis staying within permitted responsibilities helped motivate CRC. How can an agent reason and propose work while a separate authority determines whether it may execute? That practical concern became an independent research direction.</p>
          <SiteLink className="text-link" to="research#crc-architecture" setPage={setPage}>Read the CRC research</SiteLink>
        </CaseStudy>
        <CaseStudy id="continuum" title="Continuum" category="Governed agentic systems" status="Developing system · Architecture overview" lead="Independent systems work exploring orchestration, persistent knowledge, observability and controlled execution.">
          <p>Continuum brings together specialized agent roles, knowledge infrastructure and governance mechanisms. Its architectural interests include authorization boundaries, provenance, memory, evaluation and the separation of proposed actions from execution.</p>
          <p>The overview describes design intent and selected technical work. Current production readiness, uptime, test totals, graph metrics and complete enforcement require further verification.</p>
          <SiteLink className="text-link" to="continuum" setPage={setPage}>Explore the Continuum architecture</SiteLink>
        </CaseStudy>
        <CaseStudy id="crc" title="Constitutional Runtime Computation" category="Independent research" status="Conceptual architecture · Ongoing research" lead="Investigating when an agent’s reasoning may become an authorized effect.">
          <p>CRC grew from practical agent governance questions encountered in AEGIS. In its Observe, Reason, Submit, Resolve model, the agent submits a typed proposal and a separate governing runtime determines whether the transition is authorized.</p>
          <p>Authorization does not establish correctness. Conceptual architecture, formal specification, implementation and empirical validation remain distinct. The Research section preserves the open questions and earlier work.</p>
          <SiteLink className="text-link" to="research" setPage={setPage}>Explore CRC and the research index</SiteLink>
        </CaseStudy>
        <CaseStudy id="newark-ai" title="Newark AI" category="Community leadership" status="Independent nonprofit initiative · In development" image="/newarkai-logo.png" lead="Building an institution for AI education, community access and workforce development in the city we call home.">
          <p>Newark AI begins with a responsibility to the place we live and the people we share it with: our neighbors, our elders, our youth, our friends and our colleagues. We are developing a space where residents across generations can understand, question and build with AI.</p>
          <p>I am one of three co-founders. My work includes program architecture, institutional governance and making responsibilities, decisions and records clear. The first planned program, Cohort One, focuses on our youth and remains in development. Community outcomes have yet to be demonstrated.</p>
          <p>Newark AI is an independent nonprofit initiative with its own mission and governance, separate from my personal portfolio and future commercial work.</p>
          <a className="text-link" href="https://www.newarkai.org/" target="_blank" rel="noopener noreferrer">Visit Newark AI <span className="sr-only">(opens in a new tab)</span></a>
        </CaseStudy>
      </div>
      <section className="frosted-card" id="additional-work" aria-labelledby="additional-heading">
        <div className="section-tag">Retained technical work</div><h2 id="additional-heading">Additional projects</h2>
        <div className="additional-grid">
          <article><h3>FreightMind</h3><p className="status-label">Developing field-operations system</p><p>Agent coordination for logistics support, informed by commercial transportation experience. The retained overview presents architecture and intended capabilities, with operational claims qualified.</p><SiteLink className="text-link" to="freightmind" setPage={setPage}>Explore FreightMind</SiteLink></article>
          <article><h3>Financial Intelligence RAG</h3><p className="status-label">Retained design work</p><p>A financial information retrieval and evaluation design associated with Continuum’s VAULT role. Current operational maturity remains unverified.</p><SiteLink className="text-link" to="continuum#agent-manifest" setPage={setPage}>View the VAULT architecture role</SiteLink></article>
          <article><h3>Business workflow discovery</h3><p className="status-label">Discovery in progress</p><p>Understanding operational objectives, workflows and information movement before choosing automation. Evidence and stakeholder validation guide the next step.</p><SiteLink className="text-link" to="about#approach" setPage={setPage}>Read my developing methodology</SiteLink></article>
        </div>
      </section>
    </main>
  );
}
