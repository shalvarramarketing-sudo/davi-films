import { useCallback, useEffect, useRef, useState } from 'react'
import { categories } from '../config/projects.js'
import { sourceOf, ratioOf, fmtTime, share, siteUrl, store } from '../lib/util.js'
import { Play, Pause, Close, Prev, Next, Expand, Shrink, Volume, Muted, Share, Instagram } from './Icons.jsx'

export default function Player({ p, onClose, onPrev, onNext, toast }) {
  const src = sourceOf(p)
  const stage = useRef()
  const v = useRef()
  const hideT = useRef()
  const [ratio, setRatio] = useState(ratioOf(p.format) || (src.kind === 'instagram' ? 9 / 16 : 16 / 9))
  const [playing, setPlaying] = useState(false)
  const [t, setT] = useState(0)
  const [dur, setDur] = useState(0)
  const [vol, setVol] = useState(() => store.get('df-vol', 1))
  const [muted, setMuted] = useState(false)
  const [fs, setFs] = useState(false)
  const [idle, setIdle] = useState(false)
  const [needTap, setNeedTap] = useState(false)
  const cat = categories.find((c) => c.id === p.category)

  useEffect(() => { setRatio(ratioOf(p.format) || (src.kind === 'instagram' ? 9 / 16 : 16 / 9)); setT(0); setDur(0) }, [p.id])

  // tenta tocar com som; se o navegador bloquear, toca mudo e pede um toque
  const start = useCallback(() => {
    const el = v.current
    if (!el) return
    el.volume = vol
    el.muted = false
    el.play().then(() => setNeedTap(false)).catch(() => {
      el.muted = true; setMuted(true)
      el.play().catch(() => {})
      setNeedTap(true)
    })
  }, [p.id])

  // barra de progresso suave
  useEffect(() => {
    let raf
    const loop = () => { if (v.current) setT(v.current.currentTime); raf = requestAnimationFrame(loop) }
    if (playing) raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const toggle = () => {
    const el = v.current
    if (!el) return
    if (needTap) { el.muted = false; setMuted(false); setNeedTap(false) }
    el.paused ? el.play().catch(() => {}) : el.pause()
  }
  const seek = (s) => { const el = v.current; if (el) { el.currentTime = Math.max(0, Math.min(dur, s)); setT(el.currentTime) } }
  const setVolume = (x) => {
    const el = v.current
    setVol(x); store.set('df-vol', x)
    if (el) { el.volume = x; el.muted = x === 0 }
    setMuted(x === 0); setNeedTap(false)
  }
  const toggleMute = () => {
    const el = v.current
    if (!el) return
    el.muted = !el.muted
    if (!el.muted && el.volume === 0) { el.volume = 1; setVol(1) }
    setMuted(el.muted); setNeedTap(false)
  }

  const fullscreen = async () => {
    const st = stage.current, el = v.current
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        await (document.exitFullscreen?.() || document.webkitExitFullscreen?.())
      } else if (st.requestFullscreen) await st.requestFullscreen()
      else if (st.webkitRequestFullscreen) st.webkitRequestFullscreen()
      else if (el?.webkitEnterFullscreen) el.webkitEnterFullscreen() // iPhone
      else toast('Tela cheia não disponível neste navegador.')
    } catch {
      if (el?.webkitEnterFullscreen) el.webkitEnterFullscreen()
      else toast('Tela cheia não disponível aqui. Abra o site no navegador.')
    }
  }
  useEffect(() => {
    const on = () => setFs(!!(document.fullscreenElement || document.webkitFullscreenElement))
    document.addEventListener('fullscreenchange', on)
    document.addEventListener('webkitfullscreenchange', on)
    return () => { document.removeEventListener('fullscreenchange', on); document.removeEventListener('webkitfullscreenchange', on) }
  }, [])

  const wake = () => {
    setIdle(false)
    clearTimeout(hideT.current)
    hideT.current = setTimeout(() => setIdle(true), 2600)
  }
  useEffect(() => () => clearTimeout(hideT.current), [])

  // teclado
  useEffect(() => {
    const on = (e) => {
      if (e.target.tagName === 'INPUT' && e.target.type !== 'range') return
      if (e.key === 'Escape' && !document.fullscreenElement) onClose()
      else if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle() }
      else if (e.key === 'ArrowRight') seek(t + 5)
      else if (e.key === 'ArrowLeft') seek(t - 5)
      else if (e.key === 'm') toggleMute()
      else if (e.key === 'f') fullscreen()
      else if (e.key === 'n' || e.key === 'PageDown') onNext()
      else if (e.key === 'p' || e.key === 'PageUp') onPrev()
      wake()
    }
    addEventListener('keydown', on)
    return () => removeEventListener('keydown', on)
  })

  useEffect(() => {
    document.body.classList.add('lock')
    return () => document.body.classList.remove('lock')
  }, [])

  const link = `${siteUrl()}#projeto-${p.id}`

  return (
    <div className="player" role="dialog" aria-modal="true" aria-label={p.title} onMouseMove={wake}>
      <div className="player-bg" onClick={onClose} />
      <div className="player-top">
        <div className="player-title">
          <small>{cat?.label}{p.client ? ` · ${p.client}` : ''}{p.year ? ` · ${p.year}` : ''}</small>
          <strong>{p.title}</strong>
        </div>
        <div className="player-actions">
          {p.instagram && (
            <a className="icon-btn" href={p.instagram} target="_blank" rel="noopener" aria-label="Ver no Instagram" title="Ver no Instagram"><Instagram /></a>
          )}
          <button className="icon-btn" onClick={() => share(link, p.title, toast)} aria-label="Compartilhar este vídeo" title="Compartilhar"><Share /></button>
          <button className="icon-btn" onClick={onClose} aria-label="Fechar" title="Fechar (Esc)"><Close /></button>
        </div>
      </div>

      <button className="player-nav prev" onClick={onPrev} aria-label="Trabalho anterior"><Prev size={26} /></button>
      <button className="player-nav next" onClick={onNext} aria-label="Próximo trabalho"><Next size={26} /></button>

      <div ref={stage} className={`stage ${idle && playing ? 'idle' : ''} ${fs ? 'fs' : ''}`}
        style={{ '--r': ratio }} onMouseMove={wake} onTouchStart={wake}>
        {src.kind === 'file' && (
          <>
            <video ref={v} key={p.id} src={src.src} poster={p.cover || undefined} playsInline preload="auto"
              onLoadedMetadata={(e) => {
                const el = e.currentTarget
                if (el.videoWidth) setRatio(el.videoWidth / el.videoHeight)
                setDur(el.duration); start()
              }}
              onPlay={() => { setPlaying(true); wake() }} onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)} onClick={toggle} />
            {needTap && <button className="tap-sound" onClick={toggleMute}><Volume size={16} /> Toque para ativar o som</button>}
            {!playing && !needTap && <button className="big-play" onClick={toggle} aria-label="Reproduzir"><Play size={30} /></button>}
            <div className="controls">
              <button className="icon-btn" onClick={toggle} aria-label={playing ? 'Pausar' : 'Reproduzir'}>{playing ? <Pause /> : <Play />}</button>
              <span className="time">{fmtTime(t)} / {fmtTime(dur)}</span>
              <input className="scrub" type="range" min="0" max={dur || 0} step="0.01" value={Math.min(t, dur || 0)}
                style={{ '--p': `${dur ? (t / dur) * 100 : 0}%` }}
                onChange={(e) => seek(+e.target.value)} aria-label="Posição do vídeo" />
              <button className="icon-btn" onClick={toggleMute} aria-label={muted ? 'Ativar som' : 'Silenciar'}>{muted || vol === 0 ? <Muted /> : <Volume />}</button>
              <input className="vol" type="range" min="0" max="1" step="0.02" value={muted ? 0 : vol}
                style={{ '--p': `${(muted ? 0 : vol) * 100}%` }}
                onChange={(e) => setVolume(+e.target.value)} aria-label="Volume" />
              <button className="icon-btn" onClick={fullscreen} aria-label="Tela cheia">{fs ? <Shrink /> : <Expand />}</button>
            </div>
          </>
        )}
        {(src.kind === 'embed' || src.kind === 'instagram') && (
          <iframe key={p.id} src={src.src} title={p.title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen loading="lazy" />
        )}
        {src.kind === 'none' && <div className="stage-empty">Vídeo indisponível.</div>}
      </div>

      <div className="player-foot">
        <p>{p.description}{p.role ? <span> · {p.role}</span> : null}</p>
        {p.instagram && <a href={p.instagram} target="_blank" rel="noopener" className="link"><Instagram size={16} /> Publicação original no Instagram</a>}
      </div>
    </div>
  )
}
