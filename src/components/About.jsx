import Seo from "./Seo";
import SiteLink from "./SiteLink";
import Approach from "./Approach";
import { SEO_ROUTES } from "../seoData";

const EXPERIENCE = [
  ["UPS", "Operational leadership & industrial automation", "At the Secaucus hub, I supervised automated small-sort and outbound loading operations. My responsibilities included performance analysis, resource management, productivity and accuracy standards, safety, inspections, policy implementation, training and cross-training."],
  ["Information technology", "Support, networks & systems", "My earlier desktop support and infrastructure work included on-site and remote support, LAN troubleshooting, systems administration, VMware file servers and VLAN separation for administrative and other network traffic."],
  ["Daytona State College", "Supplemental mathematics instruction", "I worked with faculty to help students understand mathematical concepts and course applications, while developing effective study skills."],
  ["Transportation", "Commercial operations & Walmart Private Fleet", "Owner-operator experience with LaM Logistics LLC and subsequent work with Walmart Private Fleet brought another perspective on routing, safety, scheduling and the practical constraints of moving freight."],
];

export default function About({ setPage }) {
  return (
    <main className="inner-section about-section frosted-page" aria-labelledby="about-heading">
      <Seo {...SEO_ROUTES.about} />
      <article className="pb-card frosted-card frosted-row">
        <div className="frosted-card-heading"><div className="section-tag">About</div><h1 className="section-heading" id="about-heading">The Road That<br />Built My Work</h1></div>
        <div className="about-bio">
          <p>My name is <strong>Clarence Downs</strong>, though most people call me <strong>Faheem</strong>, and many know me as <strong className="hl">Professor Bone</strong>. My professional journey connects logistics, technology, teaching, applied AI development and independent research.</p>
          <p>The name has a story. My father was a soldier in the Vietnam War, and we lived on base in Germany. My mother says the GIs used to play with me as an infant and were amazed at my physical strength. Those soldiers gave me the name <strong>Bone Crusher</strong>. As time moved on, the “Crusher” was dropped, and I was just <strong>Bone</strong>.</p>
          <p>I have always been studious by nature, but I am not a professor in the academic sense of the word. I am a <strong>student</strong>, a questioner, always reaching beyond the next boundary.</p>
          <p>At UPS, I was selected for the transition to an automated Tilt Tray small-sort system <strong>while it was still under construction</strong>. Months of technical instruction and preparation preceded the gradual introduction of employees from the manual operation. Training and supervision required different competencies from the frontline material-handling work.</p>
          <p>That experience continues to shape my interest in technology adoption. People bring different experience and confidence to a transition. Good implementation requires attention to their responsibilities, judgment and opportunities to learn.</p>
          <p>Commercial transportation, IT support and mathematics instruction each added to that foundation. Today, AI-assisted development and agentic systems work let me bring those experiences together. <strong>Professor Bone Lab</strong> is my independent research identity, with current work on Constitutional Runtime Computation (CRC).</p>
          <p>I am also one of three co-founders of <SiteLink className="text-link" to="projects#newark-ai" setPage={setPage}>Newark AI</SiteLink>, an independent nonprofit initiative in development. That community responsibility sits alongside my personal technical work.</p>
        </div>
      </article>
      <section className="frosted-card" id="experience" aria-labelledby="experience-heading">
        <div className="section-tag">Professional foundation</div><h2 id="experience-heading">Operations, infrastructure & education</h2>
        <div className="experience-list">{EXPERIENCE.map(([place, role, text]) => <article key={place}><div><p className="card-label">{place}</p><h3>{role}</h3></div><p>{text}</p></article>)}</div>
        <SiteLink className="text-link" to="projects#ups" setPage={setPage}>Read about the UPS automation transition</SiteLink>
      </section>
      <section className="frosted-card frosted-row" id="learning" aria-labelledby="learning-heading">
        <div className="frosted-card-heading"><div className="section-tag">Education & professional direction</div><h2 id="learning-heading">Learning is part of the work.</h2></div>
        <div className="prose"><p>I completed an <strong>Associate in Science in Networking Systems Technology</strong> at Daytona State College. My <strong>Bachelor of Science in Information Technology is Paused</strong>. I also completed the <strong>Agentic AI Certificate Program associated with Johns Hopkins University</strong>; my independent research is separate from that educational relationship.</p><p><strong>AI tutoring and personalized competency development</strong> are substantive professional interests for me. Mathematics instruction and employee training inform my interest in helping beginners and professionals develop AI literacy, critical evaluation, practical fluency and human-agent orchestration skills.</p><p>I am also developing a direction in applied AI consulting and workflow engineering: understanding an operational problem, designing an appropriate response, and supporting the people whose work changes. My portfolio documents the experience and projects informing that direction.</p><SiteLink className="text-link" to="education" setPage={setPage}>View education and course completions</SiteLink></div>
      </section>
      <Approach />
      <section className="frosted-card frosted-row" id="logistics" aria-labelledby="logistics-heading">
        <div className="frosted-card-heading"><div className="section-tag">Developing specialization</div><h2 id="logistics-heading">AI in logistics & supply chains</h2></div>
        <div className="prose"><p>UPS automated sorting, workforce supervision and training, commercial transportation, and Walmart Private Fleet operations give me a practical foundation for exploring AI in logistics and supply chains.</p><p>My interests extend across third-party logistics, distribution, warehouse operations, freight management, procurement workflows, inventory-related processes and operational intelligence. I am studying agentic supply chain systems, physical and cognitive automation, and human-agent coordination as a developing professional specialization.</p><p>I want to understand where these systems help, how people retain ownership of consequential decisions, and what new competencies each role requires.</p><SiteLink className="text-link" to="projects#additional-work" setPage={setPage}>Explore retained logistics and systems work</SiteLink></div>
      </section>
      <div className="pb-card faith-note frosted-card">Because intelligence alone is not enough.<br />Systems must be built to operate in reality.</div>
    </main>
  );
}
