import { useCallback, useEffect, useRef, useState } from 'react'
import { projects, projectGroups } from '../data/site'
import Section from './Section.jsx'
import ProjectCard from './ProjectCard.jsx'

/** A horizontally scrolling row of cards, with Apple-style arrow controls. */
function Rail({ heading, items }) {
  const scroller = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const measure = useCallback(() => {
    const el = scroller.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2 })
  }, [])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    measure()
    el.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      el.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  const page = (dir) => {
    const el = scroller.current
    if (!el) return
    const card = el.querySelector('.card')
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <div className="rail-block">
      <div className="rail-head">
        <h3 className="group-head">{heading}</h3>
        <div className="rail-nav">
          <button type="button" onClick={() => page(-1)} disabled={edges.start} aria-label={`Previous ${heading}`}>
            <span className="arr left" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => page(1)} disabled={edges.end} aria-label={`Next ${heading}`}>
            <span className="arr right" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="rail" ref={scroller}>
        {items.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
      </div>
    </div>
  )
}

export default function Projects() {


  return (
    <Section id="projects" tinted label="Projects" title="Things I built, and what was hard about them.">
      {projectGroups.map((g) => {
        const items = projects.filter((p) => p.category === g.key)
        if (items.length === 0) return null
        return <Rail key={g.key} heading={g.heading} items={items} />
      })}
    </Section>
  )
}
