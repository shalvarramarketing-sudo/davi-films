import { useCallback, useEffect, useMemo, useState } from 'react'
import { projects } from './config/projects.js'
import { store } from './lib/util.js'
import Intro from './components/Intro.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Gallery from './components/Gallery.jsx'
import Player from './components/Player.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'

const fromHash = () => {
  const h = location.hash.slice(1)
  return h.startsWith('projeto-') && projects.some((p) => p.id === h.slice(8)) ? h.slice(8) : null
}
const setHash = (h) => {
  try { history.replaceState(null, '', h ? `#${h}` : location.pathname + location.search) } catch {}
}

export default function App() {
  const [open, setOpen] = useState(fromHash)
  const [filter, setFilter] = useState('all')
  const [cart, setCart] = useState(() => store.get('df-cart', {}))
  const [msg, setMsg] = useState('')

  useEffect(() => store.set('df-cart', cart), [cart])

  useEffect(() => {
    const on = () => { const id = fromHash(); if (id) setOpen(id) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

  const toast = useCallback((m) => {
    setMsg(m)
    clearTimeout(toast.t)
    toast.t = setTimeout(() => setMsg(''), 3200)
  }, [])

  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)), [filter])
  const playlist = list.some((p) => p.id === open) ? list : projects
  const idx = playlist.findIndex((p) => p.id === open)

  const show = (id) => { setOpen(id); setHash(id ? `projeto-${id}` : '') }
  const step = (d) => show(playlist[(idx + d + playlist.length) % playlist.length].id)

  // animação de entrada das seções
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -8% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero onOpen={show} />
        <Gallery list={list} all={projects} filter={filter} setFilter={setFilter} onOpen={show} />
        <Services cart={cart} setCart={setCart} toast={toast} />
        <About />
        <Contact toast={toast} />
      </main>
      {open && idx >= 0 && (
        <Player p={playlist[idx]} onClose={() => show(null)} onPrev={() => step(-1)} onNext={() => step(1)} toast={toast} />
      )}
      <div className={`toast ${msg ? 'show' : ''}`} role="status" aria-live="polite">{msg}</div>
    </>
  )
}
