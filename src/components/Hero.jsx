import { useEffect, useRef, useState } from 'react'
import { site } from '../config/site.js'
import { projects } from '../config/projects.js'
import { Play } from './Icons.jsx'
import { fmtTime } from '../lib/util.js'

const pick = () => {
  try { return matchMedia('(max-aspect-ratio: 4/5)').matches ? site.hero.mobile : site.hero.desktop }
  catch { return site.hero.desktop }
}

export default function Hero({ onOpen }) {
  const [src, setSrc] = useState(pick)
  const [tc, setTc] = useState('0:00')
  const v = useRef()
  const featured = projects.find((p) => p.id === site.hero.featuredProject) || projects[0]

  useEffect(() => {
    let mq
    try { mq = matchMedia('(max-aspect-ratio: 4/5)') } catch { return }
    const on = () => setSrc(pick())
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])

  // garante autoplay (inclusive no navegador do Instagram) e pausa fora da tela
  useEffect(() => {
    const el = v.current
    if (!el) return
    el.muted = true
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().catch(() => {})
      else el.pause()
    })
    io.observe(el)
    return () => io.disconnect()
  }, [src])

  return (
    <section className="hero" id="inicio">
      <video ref={v} key={src.src} className="hero-video" src={src.src} poster={src.poster}
        autoPlay muted loop playsInline preload="auto"
        onTimeUpdate={(e) => setTc(fmtTime(e.currentTarget.currentTime))} />
      <div className="hero-shade" />
      <div className="frame-corners" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="hero-rec" aria-hidden="true"><i /> REC <span>{tc}</span></div>

      <div className="hero-body wrap">
        <p className="hero-kicker">{site.name} · {site.role}</p>
        <h1 className="hero-title">
          {site.headline.map((l, i) => (
            <span key={i} style={{ '--d': `${0.15 + i * 0.14}s` }}>{l}</span>
          ))}
        </h1>
        <div className="hero-ctas">
          <a href="#trabalhos" className="btn btn-amber"><Play size={16} /> Assistir aos meus trabalhos</a>
          <a href="#servicos" className="btn btn-ghost">Serviços e valores</a>
          <a href="#orcamento" className="btn btn-line">Solicitar orçamento</a>
        </div>
      </div>

      {featured && (
        <button className="hero-feature" onClick={() => onOpen(featured.id)}>
          <span className="hero-feature-play"><Play size={14} /></span>
          <span>
            <small>Em destaque</small>
            {featured.title}
          </span>
        </button>
      )}
    </section>
  )
}
