import Seo from "./Seo";
import SiteLink from "./SiteLink";
import { SEO_ROUTES } from "../seoData";

const PILLARS = [
  { title: "Applied AI & workflow engineering", text: "Stakeholder needs, AI-assisted development and practical workflows. Work includes nafisahdowns.com, AEGIS and business discovery.", to: "projects#nafisah-downs", link: "Explore applied work" },
  { title: "Logistics & operational leadership", text: "UPS automated sorting, outbound supervision, employee training and commercial transportation with Walmart Private Fleet.", to: "projects#ups", link: "Read the UPS case study" },
  { title: "Agentic systems & governance", text: "Independent work on orchestration, authorization, observability and controlled execution through Continuum, AEGIS and CRC.", to: "research", link: "Explore the research" },
  { title: "Education & human competency", text: "Mathematics instruction and workforce training inform my developing interests in AI tutoring and role-specific human-agent competency.", to: "about#learning", link: "Explore education and development" },
];

export default function Hero({ setPage }) {
  return (
    <main className="hero-wrap evolution-home" aria-labelledby="home-heading">
      <Seo {...SEO_ROUTES.home} />
      <div className="hero-grid">
        <div className="hero-col hero-col-left">
          <div className="hero-card hero-card-id">
            <div className="hero-badge">A personal professional portfolio</div>
            <h1 id="home-heading" className="hero-realname">Clarence “Faheem” Downs</h1>
            <p className="hero-tagline"><strong>Applied AI · Human-Agent Orchestration · Logistics · Education</strong></p>
            <p className="hero-intro">My work brings together operational leadership, information technology, education and agentic systems development, with people at the center of technology adoption.</p>
          </div>
          <div className="hero-card hero-card-actions hero-actions">
            <SiteLink className="btn-primary" to="projects" setPage={setPage}>Explore the Portfolio</SiteLink>
            <SiteLink className="btn-glass" to="about" setPage={setPage}>My Background</SiteLink>
          </div>
        </div>
        <div className="hero-col hero-col-right">
          <div className="glass-card">
            <div className="card-label">Professor Bone Lab</div>
            <h2 className="card-title">Independent research</h2>
            <p className="card-desc">CRC investigates when agent reasoning may become an authorized action.</p>
            <SiteLink className="text-link" to="research" setPage={setPage}>Read the research</SiteLink>
          </div>
          <div className="glass-card">
            <div className="card-label">Professional direction</div>
            <h2 className="card-title">People, operations & AI</h2>
            <p className="card-desc">Developing interests in AI tutoring, applied consulting and logistics AI.</p>
            <SiteLink className="text-link" to="about#approach" setPage={setPage}>My developing approach</SiteLink>
          </div>
        </div>
      </div>
      <section className="home-pillars" aria-labelledby="pillars-heading">
        <h2 id="pillars-heading">Experience that connects.</h2>
        <div className="pillar-grid">
          {PILLARS.map((pillar) => <article className="glass-card pillar-card" key={pillar.title}>
            <h3>{pillar.title}</h3><p>{pillar.text}</p>
            <SiteLink className="text-link" to={pillar.to} setPage={setPage}>{pillar.link}</SiteLink>
          </article>)}
        </div>
      </section>
    </main>
  );
}
