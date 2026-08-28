import useReveal from '../hooks/useReveal'
import Tag from './Tag.jsx'

export default function ProjectCard({ project, index = 0 }) {
  const [ref, shown, style] = useReveal(index * 90)

  return (
    <article ref={ref} style={style} className={`card reveal${shown ? ' in' : ''}`}>
      <div className="card-bar">
        <div className="file"><b>{project.file}</b>{project.ext}</div>
        <div className="meta">{project.meta}</div>
      </div>

      <div className="card-body">
        <h3>{project.title}</h3>
        <p className="summary">{project.summary}</p>

        <div className="tags">
          {project.tags.map((t) => <Tag key={t}>{t}</Tag>)}
        </div>

        {/* Stretched link: the whole card is clickable, but the accessible
            name stays on the anchor rather than the article. */}
        <a className="more stretch" href={`#/project/${project.id}`}>
          Read more
          <span className="chev-sm" aria-hidden="true" />
          <span className="sr-only"> about {project.title}</span>
        </a>
      </div>
    </article>
  )
}
