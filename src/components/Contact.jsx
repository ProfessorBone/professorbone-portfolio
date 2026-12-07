import Seo from "./Seo";
import { SEO_ROUTES } from "../seoData";

const contacts = [
  { label: "Email", title: "clarenced2@icloud.com", href: "mailto:clarenced2@icloud.com" },
  { label: "LinkedIn", title: "linkedin.com/in/clarencedowns", href: "https://www.linkedin.com/in/clarencedowns/" },
  { label: "GitHub", title: "github.com/ProfessorBone", href: "https://github.com/ProfessorBone" },
];

export default function Contact() {
  return (
    <main className="inner-section frosted-page contact-page" aria-labelledby="contact-heading">
      <Seo {...SEO_ROUTES.contact} />
      <header className="frosted-card frosted-header frosted-row">
        <div>
          <div className="section-tag">Contact</div>
          <h1 className="section-heading" id="contact-heading">Let’s Talk</h1>
        </div>
        <p className="section-sub">
          I welcome conversations about applied AI, tutoring and professional development,
          workflow engineering, logistics and supply chain AI, technology adoption,
          human-agent orchestration, agentic systems, governance and independent research collaboration.
        </p>
      </header>
      <section className="frosted-card" aria-labelledby="conversation-heading"><h2 id="conversation-heading">Start with a conversation</h2><p>This is my personal professional portfolio. My interests in AI tutoring, applied consulting and human-agent workforce development are taking shape through practical work and ongoing study.</p><p>Share the question or operational challenge you are exploring, and the context that matters to you.</p></section>
      <div className="contact-methods">
        {contacts.map((c) => (
          <a key={c.label} href={c.href} target={c.href.startsWith("mailto") ? "_self" : "_blank"} rel="noopener noreferrer"
            className="frosted-card contact-method">
            <div className="card-label">{c.label}</div>
            <h2 className="card-title">{c.title}</h2>
          </a>
        ))}
      </div>
    </main>
  );
}
