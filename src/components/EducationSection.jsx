const school = 'K. H. Matriculation Boys Higher Secondary School, Melvisharam'
const records = [
  ['2024 – Present', 'B.E. Computer Science and Engineering', 'C. Abdul Hakeem College of Engineering and Technology, Melvisharam', '9.01 CGPA'],
  ['2023 – 2024', 'Senior Secondary (XII), Tamil Nadu State Board', school, '86.6%'],
  ['2021 – 2022', 'Secondary Education (X), Tamil Nadu State Board', school, '86.8%'],
]

export default function EducationSection() {
  return (
    <section id="education-section" aria-labelledby="education-title">
      <div className="academic-wrap">
        <h2 className="edu-header" id="education-title">
          THE FOUNDATION<span aria-hidden="true"> —</span><br />
          <em>Education.</em>
        </h2>
        <div className="academic-timeline">
          <div className="academic-track" aria-hidden="true"><div className="central-axis" /></div>
          {records.map(([year, course, institution, result]) => (
            <article className="edu-entry" key={year}>
              <div className="edu-content">
                <p className="small-label">{year}</p>
                <h3>{course}</h3>
                <p className="institution">{institution}</p>
                <div className="grade"><strong>{result}</strong> <span>Achieved</span></div>
              </div>
              <span className="academic-node" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
