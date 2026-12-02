import { useEffect } from 'react'
import { projects } from '../data/site'
import Tag from './Tag.jsx'
import LinkSlot from './LinkSlot.jsx'
import Placeholder from './Placeholder.jsx'

export default function ProjectDetail({ id }) {
  const index = projects.findIndex((p) => p.id === id)
  const project = projects[index]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!project) {
    return (
      <section className="detail">
        <div className="wrap narrow stack g20">
          <h1 className="d-title">Project not found</h1>
          <p className="lead">That link doesn&rsquo;t match any project on this site.</p>
          <a className="btn btn-primary" href="#/">Back to home</a>
        </div>
      </section>
    )
  }

  const prev = projects[index - 1]
  const next = projects[index + 1]

  return (
    <article className="detail">
      <div className="wrap">
        <a className="back" href="#/">
          <span className="arr left" aria-hidden="true" /> All projects
        </a>

        <header className="d-head">
          <div className="d-file">
            <b>{project.file}</b>{project.ext}
          </div>
          <h1 className="d-title grad">{project.title}</h1>
          <p className="lead">{project.summary}</p>
          <div className="tags">
            {project.tags.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
        </header>

        {project.image && (
          <div className="d-hero">
            <Placeholder
              src={project.image}
              alt={`${project.title} screenshot`}
              hint={project.shot}
              fit={project.imageFit || 'cover'}
              shape="wide"
            />
          </div>
        )}

        <div className="d-body">
          <div className="d-main">
            <h2 className="d-h2">Overview</h2>
            <p className="body">{project.body}</p>

            {project.hard && (
              <>
                <h2 className="d-h2">The hard part</h2>
                <p className="body">{project.hard}</p>
              </>
            )}

            {project.metrics && (
              <>
                <h2 className="d-h2">Results</h2>
                <div className="metrics">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="v grad">{m.value}</div>
                      <div className="l">{m.label}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <aside className="d-side">
            <div className="d-meta">
              <div className="d-meta-k">Type</div>
              <div className="d-meta-v">{project.meta}</div>
            </div>
            <div className="d-meta">
              <div className="d-meta-k">Built with</div>
              <div className="d-meta-v">{project.tags.join(' · ')}</div>
            </div>
            {Object.keys(project.links || {}).length > 0 && (
              <div className="d-meta">
                <div className="d-meta-k">Links</div>
                <div className="links">
                  {Object.entries(project.links).map(([k, url]) => (
                    <LinkSlot key={k} label={k} url={url} />
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        <nav className="d-nav">
          {prev ? (
            <a className="d-nav-item" href={`#/project/${prev.id}`}>
              <span className="d-nav-k">← Previous</span>
              <span className="d-nav-v">{prev.title}</span>
            </a>
          ) : <span />}
          {next && (
            <a className="d-nav-item right" href={`#/project/${next.id}`}>
              <span className="d-nav-k">Next →</span>
              <span className="d-nav-v">{next.title}</span>
            </a>
          )}
        </nav>
      </div>
    </article>
  )
}
