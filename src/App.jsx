import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { intro, projects } from './data'
import Tabs from './components/Tabs'
import ProjectTable from './components/ProjectTable'
import About from './components/About'
import CodeWork from './components/CodeWork'
import CaseStudy from './components/CaseStudy'

const getHash = () => location.hash.slice(1) || 'home'

export default function App() {
  const [route, setRoute] = useState(getHash)
  const scrollPos = useRef({})      // remembers scroll position per page so Back returns you to the same spot
  const current = useRef(getHash())

  useEffect(() => {
    const onChange = () => {
      scrollPos.current[current.current] = window.scrollY
      current.current = getHash()
      setRoute(getHash())
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const i = projects.findIndex((p) => p.id === route)
  const tab = route === 'about' ? 'about' : route === 'code' ? 'code' : 'home'

  // Case studies open at the top; Work and About restore where you were.
  useLayoutEffect(() => {
    window.scrollTo(0, i >= 0 ? 0 : scrollPos.current[route] || 0)
  }, [route])

  useEffect(() => {
    document.title = `${i >= 0 ? projects[i].title : tab === 'about' ? 'About' : tab === 'code' ? 'Code' : 'UX Work'} – ${intro.name}`
  }, [route])

  return (
    <main>
      {i >= 0 ? (
        <CaseStudy p={projects[i]} prev={projects[i - 1]} next={projects[i + 1]} />
      ) : (
        <>
          <h1>Hi, I’m {intro.name}.</h1>
          <p className="lead">{intro.blurb}</p>
          <Tabs active={tab} />
          {tab === 'about' ? <About /> : tab === 'code' ? <CodeWork /> : <ProjectTable />}
        </>
      )}
    </main>
  )
}
