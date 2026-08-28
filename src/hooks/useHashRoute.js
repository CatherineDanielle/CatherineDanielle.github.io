import { useEffect, useState } from 'react'

/**
 * A tiny hash router.
 *
 * Hash routing (rather than the History API) because this site is built for
 * GitHub Pages, which serves static files only: it has no way to rewrite
 * /project/taleme back to index.html, so a refresh or a shared deep link
 * would 404. A hash never reaches the server, so every URL works anywhere,
 * with no build-time base path and no 404.html trick.
 *
 * Routes:
 *   #/                    -> { name: 'home' }
 *   #/project/:id         -> { name: 'project', id }
 */
function parse(hash) {
  const path = hash.replace(/^#/, '') || '/'
  const match = path.match(/^\/project\/([\w-]+)$/)
  if (match) return { name: 'project', id: match[1] }
  return { name: 'home' }
}

export default function useHashRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash))

  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

/** Go to a section on the home page, from anywhere in the site. */
export function goToSection(id) {
  const scroll = () => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  if (window.location.hash && window.location.hash !== '#/') {
    window.location.hash = '#/'
    // wait for the home route to render before looking for the section
    requestAnimationFrame(() => requestAnimationFrame(scroll))
  } else {
    scroll()
  }
}
