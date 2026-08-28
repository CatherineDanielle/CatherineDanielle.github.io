import { experience, education } from '../data/site'
import useReveal from '../hooks/useReveal'
import Section from './Section.jsx'
import Tag from './Tag.jsx'

function Row({ item, index }) {
  const [ref, shown, style] = useReveal(index * 80)
  return (
    <article ref={ref} style={style} className={`xp reveal${shown ? ' in' : ''}`}>
      <div className="xp-when">
        <div className="xp-period">{item.period}</div>
        <div className="xp-place">{item.place}</div>
      </div>
      <div className="xp-what">
        <h3>{item.role}</h3>
        <div className="xp-org">{item.org}</div>
        <ul className="xp-points">
          {item.points.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
        <div className="tags">
          {item.tags.map((t) => <Tag key={t}>{t}</Tag>)}
        </div>
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where the work happened.">
      <div className="xp-list">
        {experience.map((e, i) => <Row key={e.id} item={e} index={i} />)}
      </div>

      <div className="edu">
        <div className="edu-k">Education</div>
        <div className="edu-v">
          <b>{education.degree}</b>, {education.school}
          <div className="xp-org">
            {education.focus} · GPA {education.gpa} · {education.period}
          </div>
        </div>
      </div>
    </Section>
  )
}
