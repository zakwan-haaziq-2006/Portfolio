const email = 'zakwanhaaziq06@gmail.com'

export default function ContactSection() {
  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="contact-inner">
        <p className="chapter-label contact-reveal">What’s next</p>
        <h2 id="contact-title">
          <span><span className="contact-reveal">Let’s craft</span></span>
          <span><span className="contact-reveal">the future.</span></span>
        </h2>
        <div className="contact-links contact-reveal">
          <div>
            <p>Email</p>
            <a href={'mailto:' + email}>{email}</a>
          </div>
          <div>
            <p>Network</p>
            <a href="https://www.linkedin.com/in/zakwan-haaziq-533392322/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <div>
            <p>Code</p>
            <a href="https://github.com/zakwan-haaziq-2006" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
