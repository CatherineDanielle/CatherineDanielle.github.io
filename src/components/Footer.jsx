import { profile } from '../data/site'

export default function Footer() {
  return (
    <footer>
      {profile.name} · {profile.location} · {profile.year}
    </footer>
  )
}
