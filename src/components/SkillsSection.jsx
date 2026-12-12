const groups = [
  {
    title: 'AI agents',
    text: 'Connect a conversation to the tools that check a price or place an order.',
    tools: ['Google ADK', 'LangChain', 'Gemini', 'Hugging Face'],
    icon: <><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 10.5h2m4 0h2" /></>,
  },
  {
    title: 'Backend systems',
    text: 'Validate requests, run inference and store the results.',
    tools: ['Python', 'FastAPI', 'Pydantic', 'PostgreSQL', 'SQLite', 'Firebase', 'Docker', 'Git', 'C / C++', 'Java'],
    icon: <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18" />,
  },
  {
    title: 'Computer vision',
    text: 'Detect objects in sonar images and explain what a model sees in an MRI.',
    tools: ['PyTorch', 'TensorFlow', 'OpenCV', 'YOLOv8', 'Grad-CAM'],
    icon: <><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" /><circle cx="12" cy="12" r="4" /></>,
  },
  {
    title: 'Data & evaluation',
    text: 'Clean raw signals, extract features and measure how well a model generalizes.',
    tools: ['NumPy', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Streamlit'],
    icon: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  },
]

export default function SkillsSection() {
  return (
    <section id="skills" className="chapter" aria-labelledby="tools-title">
      <div className="folio">
        <div className="chapter-intro">
          <p className="chapter-label">04 / Skills</p>
          <h2 id="tools-title" className="headline">How I build<span>.</span></h2>
        </div>
        <div>
          {groups.map(group => (
            <article key={group.title} className="tool-group">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{group.icon}</svg>
              <h3>{group.title}</h3>
              <p>{group.text}</p>
              <ul>{group.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
