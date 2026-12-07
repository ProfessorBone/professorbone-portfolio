import Seo from "./Seo";
import { SEO_ROUTES } from "../seoData";

const COURSES = [
  { title: "Advanced Python: From Analytics to AI", provider: "Great Learning", category: "Certificate program", evidence: "Completion documented by the awarded certificate: August 2025.", status: "Completed August 2025", href: "https://www.mygreatlearning.com/certificate/TWETDYEI" },
  { title: "Generative AI for Business", provider: "Great Learning", category: "Course completion", evidence: "Completion recorded in my professional résumé: July 2024.", status: "Résumé-reported completion", href: "https://www.mygreatlearning.com/certificate/RTIBYCIF" },
];

export default function Education() {
  return (
    <main className="inner-section frosted-page" aria-labelledby="education-heading">
      <Seo {...SEO_ROUTES.education} />
      <header className="frosted-card frosted-header frosted-row">
        <div><div className="section-tag">Education</div><h1 className="section-heading" id="education-heading">Education &<br />Continued Study</h1></div>
        <p className="section-sub">A foundation in information technology and networking, followed by continued study in applied and agentic AI.</p>
      </header>
      <section aria-labelledby="degrees-heading">
        <h2 className="edu-section-label" id="degrees-heading">Degree studies</h2>
        <div className="edu-grid">
          <article className="edu-card featured frosted-card frosted-row">
            <div className="frosted-card-heading"><div className="edu-badge">Bachelor of Science</div><h3 className="edu-institution">Daytona State College</h3><p className="edu-program">Information Technology</p></div>
            <div><p>Studies in applied computing and IT infrastructure.</p><span className="cert-status paused">Paused</span></div>
          </article>
          <article className="edu-card featured frosted-card frosted-row">
            <div className="frosted-card-heading"><div className="edu-badge">Associate in Science</div><h3 className="edu-institution">Daytona State College</h3><p className="edu-program">Networking Systems Technology</p></div>
            <div><p>Network architecture, systems administration and infrastructure.</p><span className="cert-status complete">Completed</span></div>
          </article>
        </div>
      </section>
      <section aria-labelledby="programs-heading">
        <h2 className="edu-section-label" id="programs-heading">Professional learning</h2>
        <div className="edu-grid">
          <article className="edu-card frosted-card frosted-row">
            <div className="frosted-card-heading"><div className="edu-badge">Certificate program</div><h3 className="edu-institution">Johns Hopkins University</h3><p className="edu-program">Agentic AI Certificate Program</p></div>
            <div><p>I completed this program. Professor Bone Lab is an independent research identity; this educational relationship does not imply university sponsorship, endorsement or supervision of that research.</p><span className="cert-status complete">Completed</span></div>
          </article>
          {COURSES.map((course) => <article key={course.title} className="edu-card frosted-card frosted-row">
            <div className="frosted-card-heading"><div className="edu-badge">{course.category}</div><h3 className="edu-institution">{course.provider}</h3><p className="edu-program">{course.title}</p></div>
            <div><p>{course.evidence}</p><a className="text-link" href={course.href} target="_blank" rel="noopener noreferrer">View {course.title} certificate record <span className="sr-only">(opens in a new tab)</span></a><div><span className="cert-status complete">{course.status}</span></div></div>
          </article>)}
        </div>
      </section>
    </main>
  );
}
