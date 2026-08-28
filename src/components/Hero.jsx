import { profile } from '../data/site'
import { goToSection } from '../hooks/useHashRoute'
import useScrollScale from '../hooks/useScrollScale'
import CodeWindow from './CodeWindow.jsx'

export default function Hero() {
  const [photoRef, photoStyle] = useScrollScale({ from: 1.08, to: 1 })
  const hasPhoto = Boolean(profile.photo)
  const framed = profile.photoFrame === 'circle'

  const jump = (e, id) => {
    e.preventDefault()
    goToSection(id)
  }

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          {/* 1 — copy */}
          <div className="hero-copy">
            <div className="status stagger s1">
              <span className="pulse" /> {profile.status}
            </div>

            <p className="greeting stagger s2">{profile.greeting}</p>
            <h1 className="grad stagger s3">{profile.name}</h1>
            <p className="lead stagger s5">{profile.bio}</p>

            <div className="actions stagger s6">
              {profile.cvs?.[0] && (
                <a className="btn btn-primary" href={profile.cvs[0].file} download>
                  <span aria-hidden="true">↓</span> Download CV
                </a>
              )}
              <a className="btn btn-quiet" href="#projects" onClick={(e) => jump(e, 'projects')}>
                See the work
              </a>
              <a className="btn btn-quiet" href={`https://${profile.github}`}>GitHub</a>
            </div>
          </div>

          {/* 2 — portrait */}
          <figure className={`portrait stagger s5${hasPhoto ? '' : ' no-photo'}${framed ? ' framed' : ''}`}>
            <div className="portrait-frame">
              {hasPhoto && (
                <img
                  ref={photoRef}
                  style={photoStyle}
                  src={profile.photo}
                  alt={`${profile.name}, ${profile.role}`}
                  loading="eager"
                  onError={(e) => { e.currentTarget.closest('.portrait').classList.add('no-photo') }}
                />
              )}
              <div className="portrait-empty">
                <div className="ph-l">Your photo</div>
                <div className="ph-h">
                  Transparent PNG at <code>public/photo.png</code>
                </div>
              </div>
            </div>
          </figure>

          {/* 3 — code window */}
          <div className="hero-code stagger s6">
            <CodeWindow file="Catherine.swift">
              <pre>
<span className="k">struct</span> <span className="t">Catherine</span>: <span className="t">iOSEngineer</span> {'{'}{'\n'}
{'\n'}
{'  '}<span className="k">let</span> school = <span className="s">"Apple Developer Academy"</span>{'\n'}
{'  '}<span className="k">let</span> frameworks: [<span className="t">Framework</span>] = [{'\n'}
{'      '}.<span className="t">arKit</span>, .<span className="t">vision</span>, .<span className="t">coreML</span>,{'\n'}
{'      '}.<span className="t">speech</span>, .<span className="t">widgetKit</span>{'\n'}
{'  '}]{'\n'}
{'\n'}
{'  '}<span className="k">func</span> <span className="f">approach</span>(<span className="k">to</span> p: <span className="t">Problem</span>) <span className="k">async</span> -&gt; <span className="t">Solution</span> {'{'}{'\n'}
{'      '}<span className="c">// understand it first</span>{'\n'}
{'      '}<span className="k">let</span> options = <span className="k">await</span> <span className="f">explore</span>(p){'\n'}
{'      '}<span className="k">return</span> <span className="f">build</span>(options.<span className="f">best</span>){'\n'}
{'          '}.<span className="f">tested</span>(with: .<span className="t">realUsers</span>){'\n'}
{'  '}{'}'}{'\n'}
{'}'}
              </pre>
            </CodeWindow>
          </div>
        </div>

        <a
          className="scroll-cue stagger s8"
          href="#projects"
          aria-label="Scroll to projects"
          onClick={(e) => jump(e, 'projects')}
        >
          <span>Scroll down</span>
          <span className="chev" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
