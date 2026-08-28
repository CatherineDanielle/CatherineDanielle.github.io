import useHashRoute from './hooks/useHashRoute'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Stack from './components/Stack.jsx'
import Approach from './components/Approach.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ProjectDetail from './components/ProjectDetail.jsx'

function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Experience />
      <Stack />
      <Approach />
      <Testimonials />
      <Contact />
    </>
  )
}

export default function App() {
  const route = useHashRoute()

  return (
    <>
      <Nav />
      <main>
        {route.name === 'project' ? <ProjectDetail id={route.id} /> : <Home />}
      </main>
      <Footer />
    </>
  )
}
