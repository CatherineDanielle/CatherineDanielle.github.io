import { profile } from '../data/site'
import Section from './Section.jsx'

export default function Contact() {
  const items = [
    { k: 'Email', v: profile.email, href: `mailto:${profile.email}` },
    { k: 'Phone', v: profile.phone },
    { k: 'GitHub', v: profile.github, href: `https://${profile.github}` },
    { k: 'LinkedIn', v: profile.linkedin, href: `https://${profile.linkedin}` },
  ]

  return (
    <Section id="contact" tinted label="Contact" title="Open to IT consulting and iOS engineering roles, and freelance work.">
      <div className="contact">
        {items.map((i) => (
          <div className="ci" key={i.k}>
            <div className="k2">{i.k}</div>
            <div className="v2">{i.href ? <a href={i.href}>{i.v}</a> : i.v}</div>
          </div>
        ))}
      </div>

      <div className="actions">
        {profile.cvs.map((cv, i) => (
          <a
            key={cv.file}
            className={`btn ${i === 0 ? 'btn-primary' : 'btn-quiet'}`}
            href={cv.file}
            download
          >
            <span aria-hidden="true">↓</span> {cv.label}
          </a>
        ))}
      </div>
    </Section>
  )
}
