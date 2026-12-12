import { PROJECTS } from '../projects'

function Cover({ project, index }) {
  return (
    <div className="case-cover">
      <img src={import.meta.env.BASE_URL + project.image} alt="" />
      <div className="cover-index">
        <span>{String(index + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span>
        <span>{project.tech.join('  ·  ')}</span>
      </div>
    </div>
  )
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="chapter" aria-labelledby="work-title">
      <div className="folio">
        <div className="chapter-intro">
          <p className="chapter-label">03 / Selected work</p>
          <h2 className="headline" id="work-title">What I’ve built<span>.</span></h2>
        </div>
        <div className="case-list">
          <div className="gallery" aria-hidden="true">
            {PROJECTS.map((project, i) => <Cover key={project.title} project={project} index={i} />)}
          </div>
          <div>
            {PROJECTS.map((project, i) => (
              <article key={project.title} id={'project-' + (i + 1)} className="project-stage">
                <div className="case-text">
                  <p className="small-label">{project.role}</p>
                  <h3>{project.title}</h3>
                  <Cover project={project} index={i} />
                  <p className="question">{project.problem}</p>
                  <p>{project.approach}</p>
                  <p>{project.outcome}</p>
                  <dl className="metrics">
                    {Object.entries(project.metrics).map(([label, value]) => (
                      <div key={label}><dt className="small-label">{label}</dt><dd>{value}</dd></div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
