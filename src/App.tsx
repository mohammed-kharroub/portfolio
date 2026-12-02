import { lazy, Suspense, useEffect, useState } from 'react'
import Lenis from 'lenis'
import { motion, useScroll, useTransform } from 'framer-motion'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Skills from './sections/Skills'
import { WhatsAppFloat } from './components/WhatsApp'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Contact from './sections/Contact'
import { setLenis } from './lib/scroll'

const Scene = lazy(() => import('./three/Scene'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [webgl] = useState(hasWebGL)
  const { scrollY } = useScroll()
  const dim = useTransform(scrollY, (v) => Math.min(v / (window.innerHeight || 1), 1) * 0.5)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true })
    setLenis(lenis)
    let raf = 0
    const loop = (t: number) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      {webgl ? (
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      ) : (
        <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(168,85,255,0.25),transparent_60%),radial-gradient(ellipse_at_20%_80%,rgba(34,232,255,0.18),transparent_60%)]" />
      )}
      {/* dims the 3D background once we leave the hero so content stays readable */}
      <motion.div className="pointer-events-none fixed inset-0 z-[1] bg-void" style={{ opacity: dim }} />
      <div className="overlay-fx" />
      <div className="overlay-grain" />
      <Cursor />
      <Nav />
      <main className="relative z-10 overflow-x-clip">
        <Hero ready={ready} />
        <About />
        <Services />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <WhatsAppFloat />
    </>
  )
}
