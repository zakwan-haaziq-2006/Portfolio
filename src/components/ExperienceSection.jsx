const roles = [
  {
    period: 'Aug – Sep 2025',
    company: 'Novi Tech R&D',
    role: 'Machine Learning Intern',
    story: 'I trained models for classification, regression and object detection. Building Streamlit apps gave me a way to put those models in front of people and see predictions in real time.',
    tools: 'PyTorch, Scikit-learn, Streamlit',
  },
  {
    period: 'Sep – Oct 2025',
    company: 'CodSoft',
    role: 'Machine Learning Intern',
    story: 'Across five classification tasks, I built pipelines to handle missing values, encode categories and remove outliers. I used cross-validation, F1 and ROC AUC to compare models.',
    tools: 'Scikit-learn, NumPy',
  },
  {
    period: 'Sep 2026 – Present',
    company: 'Proteus Arc',
    role: 'Machine Learning Lead',
    story: 'I lead the EEG analysis for our Alzheimer’s research. My team needs consistent data across studies, so I check diagnostic labels and build pipelines that can resume from the last processed recording.',
    tools: 'Python, NumPy, Pandas',
  },
]

export default function ExperienceSection() {
  return (
    <section id="experience-section" className="chapter" aria-labelledby="journey-title">
      <div className="folio split">
        <div className="section-lead">
          <p className="chapter-label">02 / Experience</p>
          <h2 className="headline" id="journey-title">From intern<br />to ML lead<span>.</span></h2>
        </div>
        <ol className="journey">
          <li aria-hidden="true" className="journey-rail"><div /></li>
          {roles.map(job => (
            <li className="role" key={job.company}>
              <span className="milestone" aria-hidden="true" />
              <div className="role-body">
                <p className="small-label">{job.period}</p>
                <h3>{job.company}</h3>
                <h4>{job.role}</h4>
                <p>{job.story}</p>
                <small>{job.tools}</small>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
