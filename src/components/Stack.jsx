import { frameworks, toolGroups } from '../data/site'
import Section from './Section.jsx'
import CodeWindow from './CodeWindow.jsx'

export default function Stack() {
  return (
    <Section id="stack" tinted label="Apple frameworks" title="Eight, in real project work.">
      <CodeWindow file="Frameworks.swift">
        <div className="imports">
          {frameworks.map((f) => (
            <div key={f.name}>
              <span className="k">import</span> <span className="t">{f.name}</span>
              {'  '}
              <span className="c">{`// ${f.note}`}</span>
            </div>
          ))}
        </div>
      </CodeWindow>

      <div className="tools">
        {toolGroups.map((g) => (
          <div className="tool" key={g.label}>
            <h3>{g.label}</h3>
            <div className="v">{g.value}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}
