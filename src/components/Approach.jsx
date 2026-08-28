import { steps } from '../data/site'
import useReveal from '../hooks/useReveal'
import Section from './Section.jsx'

function Step({ item, index }) {
  const [ref, shown, style] = useReveal(index * 80)
  return (
    <div ref={ref} style={style} className={`step reveal${shown ? ' in' : ''}`}>
      <div className="i">{item.n}</div>
      <h3>{item.title}</h3>
      <p>{item.body}</p>
    </div>
  )
}

export default function Approach() {
  return (
    <Section label="How I work" title="Understand the problem before choosing the technology.">
      <div className="steps">
        {steps.map((s, i) => <Step key={s.n} item={s} index={i} />)}
      </div>
    </Section>
  )
}
