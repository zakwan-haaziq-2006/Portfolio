import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useStory(root) {
  useLayoutEffect(() => {
    const page = root.current
    const select = gsap.utils.selector(page)
    const media = gsap.matchMedia()
    const progress = gsap.to(select('.story-progress'), {
      scaleX: 1, ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: true },
    })

    media.add('(prefers-reduced-motion: no-preference)', () => {
      // Tie each reveal to its own position so scrolling back rewinds it.
      function during(trigger, start = 'top 96%', end = 'top 70%') {
        return { trigger, start, end, scrub: 0.24 }
      }

      select('.section-lead, .chapter-intro, .case-text').forEach(block => {
        gsap.from(block.children, {
          y: 28, opacity: 0, stagger: .07, ease: 'power2.out',
          scrollTrigger: during(block),
        })
      })

      const axis = select('.academic-timeline')[0]
      gsap.from(select('.edu-header'), {
        y: 30, opacity: 0, scrollTrigger: during(select('#education-section')[0], 'top 92%', 'top 58%'),
      })
      gsap.from(select('.central-axis'), {
        scaleY: 0, ease: 'none', scrollTrigger: during(axis, 'top 65%', 'bottom 65%'),
      })
      select('.edu-entry').forEach((entry, i) => {
        gsap.from(entry.querySelector('.edu-content'), {
          x: () => window.innerWidth > 840 ? (i % 2 ? 42 : -42) : 0,
          y: 18, opacity: 0, ease: 'power2.out',
          scrollTrigger: { ...during(entry, 'top 96%', 'top 60%'), invalidateOnRefresh: true },
        })
        gsap.from(entry.querySelector('.academic-node'), {
          scale: .5, backgroundColor: '#bbb', scrollTrigger: during(entry, 'center 75%', 'center 64%'),
        })
      })

      select('.narration p').forEach(line => {
        gsap.from(line.children, {
          color: '#b2b2b2', stagger: .07, duration: .28, ease: 'none',
          scrollTrigger: during(line, 'top 88%', 'bottom 57%'),
        })
      })

      const jobs = select('.role')
      const last = jobs[jobs.length - 1]
      gsap.from(select('.journey-rail div'), {
        scaleY: 0, ease: 'none',
        scrollTrigger: {
          ...during(jobs[0], 'top 62%', 'top 62%'), endTrigger: last,
          onRefresh: () => { select('.journey-rail')[0].style.height = last.offsetTop + 'px' },
        },
      })
      jobs.forEach((job, i) => {
        const body = job.querySelector('.role-body')
        gsap.from(job.querySelector('.milestone'), {
          scale: .65, backgroundColor: '#cacaca', scrollTrigger: during(job, 'top 68%', 'top 60%'),
        })
        gsap.from(body.children, {
          y: 22, opacity: 0, stagger: .07, scrollTrigger: during(job, 'top 92%', 'top 60%'),
        })
        if (job !== last) gsap.to(body, {
          opacity: .5, scrollTrigger: during(jobs[i + 1], 'top 65%', 'top 38%'),
        })
      })

      select('.metrics, .tool-group').forEach(group => {
        gsap.from(group.children, {
          y: 18, opacity: 0, stagger: .1, ease: 'power2.out',
          scrollTrigger: during(group, 'top 97%', 'top 76%'),
        })
      })

      gsap.from(select('.contact-reveal'), {
        y: 80, opacity: 0, duration: 1.2, stagger: .1, ease: 'power3.out',
        scrollTrigger: {
          trigger: select('#contact')[0], start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })
    })

    // Only the wide layout keeps the artwork in place as the copy advances.
    media.add('(min-width: 961px) and (prefers-reduced-motion: no-preference)', () => {
      const cases = select('.project-stage')
      select('.gallery .case-cover').forEach((cover, i) => {
        if (!i) return
        gsap.from(cover, {
          clipPath: 'inset(100% 0 0 0)', ease: 'power2.inOut',
          scrollTrigger: { trigger: cases[i], start: 'top 70%', end: 'top 35%', scrub: .28 },
        })
      })
    })

    return () => {
      media.revert()
      progress.scrollTrigger.kill()
      progress.revert()
    }
  }, [root])
}
