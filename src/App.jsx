import { useEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import EducationSection from './components/EducationSection'
import TechStackSection from './components/TechStackSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import useStory from './components/useStory'
import SkillsSection from './components/SkillsSection'
import ContactSection from './components/ContactSection'
import NeuralCloudVanilla from './components/NeuralCloudVanilla'
import CustomCursor from './components/CustomCursor'
import './components/story.css'

export default function App() {
  const main = useRef(null)
  useStory(main)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis
    const syncMotion = () => {
      lenis?.destroy()
      if (motion.matches) return
      lenis = new Lenis({ duration: 1, anchors: true, autoRaf: true })
      lenis.on('scroll', ScrollTrigger.update)
    }

    syncMotion()
    motion.addEventListener('change', syncMotion)
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(frame)
      motion.removeEventListener('change', syncMotion)
      lenis?.destroy()
    }
  }, [])

  return (
    <>
      <CustomCursor />
      <NeuralCloudVanilla />
      <main ref={main} className="relative z-[1]">
        <div className="story-progress" aria-hidden="true" />
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <TechStackSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </>
  )
}
