import Reveal from './Reveal.jsx'

export default function Section({ id, tinted = false, label, title, intro, children, flush = false }) {
  return (
    <section id={id} className={tinted ? 'tinted' : undefined} style={flush ? { paddingTop: 0 } : undefined}>
      <div className="wrap stack g40">
        {(label || title || intro) && (
          <Reveal className="narrow">
            {label && <div className="label">{label}</div>}
            {title && <h2>{title}</h2>}
            {intro && <p className="lead" style={{ marginTop: 14 }}>{intro}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
