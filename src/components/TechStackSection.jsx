import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TECH_GROUPS = [
  {
    title: 'AI Agents & Applications',
    items: ['Google ADK', 'LangChain', 'Gemini', 'Hugging Face', 'Streamlit']
  },
  {
    title: 'Machine Learning Core',
    items: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV', 'YOLOv8', 'Grad-CAM']
  },
  {
    title: 'Data & Infrastructure',
    items: ['FastAPI', 'Docker', 'NumPy', 'Pandas', 'PostgreSQL', 'SQLite']
  },
  {
    title: 'Languages',
    items: ['Python', 'C / C++', 'Java']
  }
]

const TechStackSection = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.matchMedia()
    ctx.add('(prefers-reduced-motion: no-preference)', () => {
      // Heading animation
      gsap.fromTo('.tech-heading', 
        { opacity: 0, x: -50 },
        { 
          opacity: 1, x: 0, duration: 1.5, ease: 'expo.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // List stagger animation
      gsap.utils.toArray('.tech-group').forEach(group => {
        gsap.from(group.querySelectorAll('h3, span'), {
          opacity: 0, y: 20, stagger: .06, ease: 'power2.out',
          scrollTrigger: { trigger: group, start: 'top 95%', end: 'top 68%', scrub: .22 }
        })
      })

    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="tech-section"
      ref={containerRef}
      className="relative min-h-screen flex items-center py-24 px-6 lg:py-32 lg:px-20 bg-[#f5f5f4] overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        <div className="lg:col-span-4 tech-heading">
          <h2 className="text-6xl lg:text-[clamp(64px,7vw,96px)] font-bold leading-none tracking-tighter text-black/30 uppercase">
            The<br />
            <span className="text-black font-medium">Stack.</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#dd0000] mt-6" />
        </div>
        
        {/* DOM-Based Simple Stack Grid */}
        <div className="lg:col-span-8 flex flex-col gap-10 mt-12 lg:mt-0">
          {TECH_GROUPS.map((group, idx) => (
            <div key={idx} className="tech-group">
              <h3 className="text-sm lg:text-base uppercase tracking-widest text-black/40 font-bold mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-3 lg:gap-4">
                {group.items.map(item => (
                  <span 
                    key={item} 
                    className="px-4 py-2 lg:px-6 lg:py-3 border border-black/15 text-base lg:text-xl font-medium tracking-tight text-black hover:border-black/40 hover:bg-black/5 transition-colors duration-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default TechStackSection;
