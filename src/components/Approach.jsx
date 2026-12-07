const STEPS = [
  ["Discover", "Understand objectives, processes, responsibilities and reported challenges. Include the people doing the work. Record and transcribe structured interviews only with informed consent."],
  ["Map", "Trace workflows, information movement, dependencies, decision points, human responsibilities, manual interventions and validation needs."],
  ["Validate", "Use AI-assisted analysis to suggest bottlenecks and opportunities, then test those interpretations with the people performing the work."],
  ["Design", "Decide what AI may do, what people control, where authorization is required, what information stays protected, how exceptions work and who remains accountable."],
  ["Implement", "Build and test a scoped solution against measurable objectives and validation criteria. Add automation where it serves the work."],
  ["Develop", "Help people build competencies suited to their responsibilities. Account for changes in autonomy, expertise, professional identity and meaningful ownership."],
  ["Improve", "Use performance measures, feedback and failure-correction procedures to improve the workflow and the capabilities of the people using it."],
];

export default function Approach() {
  return (
    <section className="frosted-card approach-section" id="approach" aria-labelledby="approach-heading">
      <div className="section-tag">A developing professional approach</div>
      <h2 id="approach-heading">Build the workflow.<br />Develop the people.</h2>
      <p className="approach-intro">Professional experience, applied AI work and ongoing study inform how I approach AI adoption. This is a developing methodology, with validation built into the work.</p>
      <ol className="approach-steps">
        {STEPS.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
      </ol>
      <p>Not everyone needs to become an AI engineer or an agent orchestrator. The competency should fit the role and preserve meaningful human judgment and accountability.</p>
      <details className="study-note"><summary>Ideas informing my study</summary><p>My ongoing study includes Scope Collapse, Mastery Vacuum, Purpose Drift, Human Value Mapping, human-agent orchestration, and Clarity, Context and Correction. These are concepts I am studying, rather than claims of original invention or a validated proprietary framework.</p></details>
      <blockquote>Success should be measured not only by what AI can accomplish, but also by what people become capable of accomplishing with it.</blockquote>
    </section>
  );
}
