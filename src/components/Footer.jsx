import SiteLink from "./SiteLink";

export default function Footer({ setPage }) {
  return (
    <footer className="pb-footer">
      <div className="pb-footer-grid">
        <div className="pb-footer-col">
          <div className="pb-footer-brand">Professor Bone</div>
          <div className="pb-footer-role">Applied AI · Operations · Education</div>
          <div className="pb-footer-ident"><div>Clarence “Faheem” Downs</div><div>Professor Bone Lab · Independent research</div></div>
          <div className="pb-footer-socials">
            <a href="https://github.com/ProfessorBone" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/clarencedowns/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:clarenced2@icloud.com">Email</a>
          </div>
        </div>
        <div className="pb-footer-col">
          <div className="pb-footer-col-label">Portfolio</div>
          <ul className="pb-footer-nav">
            {[["projects#nafisah-downs", "nafisahdowns.com"], ["projects#ups", "UPS"], ["projects#aegis", "AEGIS"], ["continuum", "Continuum"], ["projects#newark-ai", "Newark AI"], ["freightmind", "FreightMind"]].map(([to, title]) => <li key={to}><SiteLink className="pb-footer-link" to={to} setPage={setPage}>{title}</SiteLink></li>)}
          </ul>
        </div>
        <div className="pb-footer-col">
          <div className="pb-footer-col-label">Explore & connect</div>
          <ul className="pb-footer-nav">
            {[["research", "Current research · CRC"], ["research#earlier-work", "Earlier research papers"], ["about", "Professional background"], ["about#approach", "AI adoption approach"], ["education", "Education"]].map(([to, title]) => <li key={to}><SiteLink className="pb-footer-link" to={to} setPage={setPage}>{title}</SiteLink></li>)}
          </ul>
          <SiteLink className="pb-footer-cta" to="contact" setPage={setPage}>Let’s Talk</SiteLink>
        </div>
      </div>
      <div className="pb-footer-bottom"><span className="pb-footer-copy">© {new Date().getFullYear()} Clarence Downs · Professor Bone Lab</span><span>Personal professional portfolio</span></div>
    </footer>
  );
}
