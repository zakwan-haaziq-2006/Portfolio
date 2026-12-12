import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROJECTS } from '../projects'
import portrait from '../assets/zakwan.webp'
import './hero.css'

gsap.registerPlugin(ScrollTrigger)

const links = [
  ['About', 'about-section'],
  ['Stack', 'tech-section'],
  ['Experience', 'experience-section'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
]

function Arrow({ down = false }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" aria-hidden="true" style={{ transform: down ? 'rotate(90deg)' : undefined }}>
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  return (
    <header className="hero-header" onKeyDown={e => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        menuButton.current.focus()
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
    }}>
      <a href="#intro" className="wordmark" onClick={() => setOpen(false)}>Zakwan Haaziq<span>.</span></a>
      <button type="button" className="menu-toggle" ref={menuButton}
        aria-controls="hero-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '-' : '+'}</span>
      </button>
      <nav aria-label="Main" id="hero-nav" className={open ? 'is-open' : ''}>
        {links.map(([label, id]) => (
          <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <a className="contact-link" href="#contact" onClick={() => setOpen(false)}>Get in touch <Arrow /></a>
    </header>
  )
}

function ProjectReel() {
  const [paused, setPaused] = useState(false)
  return (
    <div className="reel" data-paused={paused}>
      <div className="reel-track">
        {[0, 1, 2].map(copy => (
          <div className="reel-set" key={copy} aria-hidden="true">
            {PROJECTS.map((project, index) => (
              <a key={project.title} href={`#project-${index + 1}`} tabIndex={-1} className="reel-item">
                <img src={`${import.meta.env.BASE_URL}${project.image}`} alt="" />
                <span>{project.previewTitle ?? project.title} <Arrow /></span>
              </a>
            ))}
          </div>
        ))}
      </div>
      <button type="button" className="reel-toggle" aria-label={paused ? 'Play project previews' : 'Pause project previews'}
        onClick={() => setPaused(!paused)}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M2 1 11 6 2 11Z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
        </svg>
      </button>
    </div>
  )
}

// Normalized positions along the sticky stage. The two holds keep the text
// readable and the final project links clickable before the page moves on.
const NAME = 0.34
const REVEAL = 0.88

function Signal() {
  return (
    <svg className="signal" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) => (
        <path key={i} fill="none" stroke="currentColor" strokeWidth=".85"
          d={`M-100 ${290 + i * 9} C210 ${-95 + i * 8} 340 ${720 - i * 14} 720 350 S1220 ${-20 + i * 20} 1540 ${440 - i * 10}`} />
      ))}
    </svg>
  )
}

function Opening({ advance }) {
  return (
    <div className="opening">
      <Signal />
      <div className="intro-tools">
        <span className="wordmark" aria-hidden="true">ZH<span>.</span></span>
        <button type="button" className="skip-intro" onClick={() => advance(true)}>
          Skip intro <Arrow down />
        </button>
      </div>
      <div className="hello" aria-hidden="true">
        <div><span>H</span><span>i</span><i /></div>
      </div>
      <div className="identity" aria-hidden="true">
        <div className="intro-prefix">I am</div>
        <div className="name-mask">
          <div className="intro-name">Zakwan Haaziq<span>.</span></div>
        </div>
        <p>AI &amp; ML Engineer</p>
      </div>
      <button className="scroll-cue" type="button" onClick={() => advance(false)}>
        Scroll to explore
        <svg width="20" height="24" viewBox="0 0 20 24" fill="none" aria-hidden="true">
          <path d="M10 2v19M3 14l7 7 7-7" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
    </div>
  )
}

export default function HeroSection() {
  const root = useRef(null)
  const stage = useRef(null)

  function advance(skip) {
    const top = root.current.getBoundingClientRect().top
    const distance = root.current.offsetHeight - stage.current.offsetHeight
    const next = skip || -top / distance >= NAME - 0.03 ? REVEAL : NAME
    window.scrollTo({ top: window.scrollY + top + distance * next, behavior: 'smooth' })
  }

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline()
        .from('.hello span', { yPercent: 115, duration: 0.84, stagger: 0.085, ease: 'power4.out' })
        .from('.hello i', { y: '-0.8em', scale: 0, duration: 0.64, ease: 'bounce.out' }, 0.36)
        .from('.scroll-cue', { opacity: 0, duration: 0.6 }, 0.6)

      const timeline = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => '+=' + (root.current.offsetHeight - stage.current.offsetHeight),
          scrub: 0.34,
          invalidateOnRefresh: true,
        },
      })

      timeline
        .to('.hello', { yPercent: -75, autoAlpha: 0, duration: 0.15 }, 0)
        .to('.signal', { scale: 1.18, opacity: 0.12, duration: 0.32 }, 0)
        .from('.intro-prefix', { y: 12, autoAlpha: 0, duration: 0.09 }, 0.07)
        .from('.intro-name', { yPercent: 112, duration: 0.19, ease: 'power3.out' }, 0.13)
        .from('.identity p', { y: 18, opacity: 0, duration: 0.10 }, 0.225)
        .to('.identity', { yPercent: -58, opacity: 0, duration: 0.15 }, 0.43)
        .to('.opening', { autoAlpha: 0, duration: 0.105 }, 0.445)
        .fromTo('.portrait', {
          y: (_, element) => stage.current.offsetHeight - element.offsetTop,
        }, { y: 0, duration: 0.3, ease: 'power2.out' }, 0.495)
        .from('.hero-header', { autoAlpha: 0, y: -18, duration: 0.14 }, 0.61)
        .fromTo('.hero-copy', { autoAlpha: 0, y: 35 }, { autoAlpha: 1, y: 0, duration: 0.15 }, 0.635)
        .fromTo('.hero-note', { autoAlpha: 0, y: 35 }, { autoAlpha: 1, y: 0, duration: 0.15 }, 0.66)
        .from('.reel', { autoAlpha: 0, duration: 0.095 }, 0.70)
        .from('.reel-track', { x: '42vw', duration: 0.18, ease: 'power3.out' }, 0.70)
        .set('.reel', { attr: { 'data-ready': 'true' } }, 0.795)
        .to({}, { duration: 1 }, 0)
    }, root)
    return () => media.revert()
  }, [])

  return (
    <section id="intro" className="intro" ref={root} aria-label="Introduction">
      <div id="hero" className="hero" ref={stage}>
        <Opening advance={advance} />
        <Header />
        <ProjectReel />
        <div className="portrait">
          <img className="portrait-art" src={portrait} alt="Zakwan Haaziq" width="1817" height="2272" fetchpriority="high" />
        </div>
        <div className="hero-copy">
          <p className="greeting">Hi, I'm Zakwan</p>
          <h1 id="intro-title">AI &amp; ML <br />Engineer<span>.</span></h1>
          <a className="work-link" href="#projects">View projects <Arrow down /></a>
        </div>
        <div className="hero-note">
          <p>I build AI agents and Python APIs, and train the vision models behind my apps.</p>
          <div className="hero-socials">
            <a href="https://github.com/zakwan-haaziq-2006" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
            <a href="https://www.linkedin.com/in/zakwan-haaziq-533392322/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
