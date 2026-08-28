import { testimonials } from '../data/site'
import useReveal from '../hooks/useReveal'
import Section from './Section.jsx'

function Card({ item, index }) {
  const [ref, shown, style] = useReveal(index * 90)
  const filled = Boolean(item.quote)

  return (
    <figure
      ref={ref}
      style={style}
      className={`quote-card${filled ? '' : ' empty'} reveal${shown ? ' in' : ''}`}
    >
      {filled ? (
        <>
          <div className="qmark grad" aria-hidden="true">&ldquo;</div>
          <blockquote className="qtext">{item.quote}</blockquote>
          <figcaption className="qwho">
            <div className="qavatar" aria-hidden="true" />
            <div>
              <div className="qname">{item.name}</div>
              <div className="qrole">{item.role}</div>
            </div>
          </figcaption>
        </>
      ) : (
        <>
          <div className="qask">Ask: {item.ask}</div>
          <div className="qhint">{item.hint}</div>
          <div className="qwho qwho-empty">
            <div className="qavatar" aria-hidden="true" />
            <div className="qrole">Name and role go here</div>
          </div>
        </>
      )}
    </figure>
  )
}

export default function Testimonials() {
  return (
    <Section label="Testimonials" title={testimonials.intro}>
      <div className="quotes">
        {testimonials.items.map((t, i) => <Card key={t.id} item={t} index={i} />)}
      </div>
    </Section>
  )
}
