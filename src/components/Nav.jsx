import useScrolled from '../hooks/useScrolled'
import { goToSection } from '../hooks/useHashRoute'

const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const scrolled = useScrolled(12)

  const jump = (e, id) => {
    e.preventDefault()
    goToSection(id)
  }

  return (
    <nav className={scrolled ? 'is-scrolled' : undefined}>
      <div className="nav-in">
        <a className="nav-name" href="#/">
          <span>let</span> catherine
        </a>
        <div className="nav-links">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => jump(e, l.id)}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
