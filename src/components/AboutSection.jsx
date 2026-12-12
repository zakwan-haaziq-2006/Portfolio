const story = [
  'For my family’s business, that meant teaching an agent to check the catalog, calculate a total and wait for confirmation before placing an order.',
  'For a marine debris project, it meant connecting a vision model to an API that turns sonar detections into a report.',
  'I’m Zakwan, a computer science student and the machine learning lead at Proteus Arc. I like building the parts that connect a model to the person using it.',
]

export default function AboutSection() {
  return (
    <section id="about-section" className="chapter" aria-labelledby="about-title">
      <div className="folio split">
        <div className="section-lead">
          <p className="chapter-label">01 / About</p>
          <h2 className="headline" id="about-title">What happens <em>after</em> the model answers<span>?</span></h2>
        </div>
        <div className="narration">
          {story.map(line => (
            <p key={line}>{line.split(' ').map((word, i) => <span key={i}>{word} </span>)}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
