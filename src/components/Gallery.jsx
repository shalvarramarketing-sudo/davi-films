import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { categories } from '../config/projects.js'
import { Play } from './Icons.jsx'
import { ratioOf, isTouch, sourceOf } from '../lib/util.js'

// Organiza os cards em linhas justificadas: cada vídeo mantém a proporção original.
function justify(ratios, W, H, gap) {
  const rows = []
  const hOf = (sum, n) => (W - gap * (n - 1)) / sum
  let row = [], sum = 0
  ratios.forEach((r, i) => {
    if (row.length && (sum + r) * H + gap * row.length > W) {
      // fecha a linha antes ou depois deste vídeo, o que deixar a altura mais perto do ideal
      const before = hOf(sum, row.length)
      const after = hOf(sum + r, row.length + 1)
      if (Math.abs(Math.log(after / H)) < Math.abs(Math.log(before / H))) {
        row.push(i); rows.push({ items: row, h: after }); row = []; sum = 0; return
      }
      rows.push({ items: row, h: row.length === 1 ? Math.min(before, H * 1.6) : before }); row = []; sum = 0
    }
    row.push(i); sum += r
  })
  if (row.length) {
    const full = hOf(sum, row.length)
    rows.push({ items: row, h: Math.min(full, row.length === 1 ? H : H * 1.25) })
  }
  return rows
}

function Card({ p, w, h, onOpen, onRatio }) {
  const ref = useRef()
  const vid = useRef()
  const [hot, setHot] = useState(false)
  const [armed, setArmed] = useState(false)
  const src = sourceOf(p)
  const preview = p.preview || (src.kind === 'file' ? src.src : null)
  const cat = categories.find((c) => c.id === p.category)

  // no celular a prévia toca sozinha quando o card está bem visível
  useEffect(() => {
    if (!isTouch() || !preview) return
    const io = new IntersectionObserver(([e]) => setHot(e.intersectionRatio > 0.65), { threshold: [0, 0.65, 1] })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [preview])

  useEffect(() => { if (hot) setArmed(true) }, [hot])
  useEffect(() => {
    const v = vid.current
    if (!v) return
    if (hot) { v.muted = true; v.play().catch(() => {}) } else v.pause()
  }, [hot, armed])

  return (
    <button ref={ref} className={`card ${hot ? 'hot' : ''} ${w < 190 ? 'narrow' : ''}`} style={{ width: w, height: h }}
      onMouseEnter={() => !isTouch() && setHot(true)} onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)} onBlur={() => setHot(false)}
      onClick={() => onOpen(p.id)} aria-label={`Assistir: ${p.title}`}>
      {p.cover ? (
        <img src={p.cover} alt="" loading="lazy" decoding="async"
          onLoad={(e) => onRatio(p.id, e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)} />
      ) : src.kind === 'file' ? (
        <video src={`${src.src}#t=1`} muted playsInline preload="metadata"
          onLoadedMetadata={(e) => onRatio(p.id, e.currentTarget.videoWidth / e.currentTarget.videoHeight)} />
      ) : <div className="card-blank" />}
      {preview && armed && (
        <video ref={vid} className="card-preview" src={preview} muted loop playsInline preload="auto"
          onCanPlay={(e) => hot && e.currentTarget.play().catch(() => {})} />
      )}
      <span className="card-shade" />
      <span className="card-play"><Play size={18} /></span>
      <span className="card-meta">
        <small>{cat?.label}{p.duration ? ` · ${p.duration}` : ''}{p.format ? ` · ${p.format}` : ''}</small>
        <strong>{p.title}</strong>
      </span>
    </button>
  )
}

export default function Gallery({ list, filter, setFilter, all, onOpen }) {
  const box = useRef()
  const [W, setW] = useState(0)
  const [ratios, setRatios] = useState({})

  useLayoutEffect(() => {
    const el = box.current
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    setW(el.clientWidth)
    return () => ro.disconnect()
  }, [])

  const rOf = (p) => ratioOf(p.format) || ratios[p.id] || 9 / 16
  const onRatio = (id, r) => setRatios((s) => (s[id] || !r || isNaN(r) ? s : { ...s, [id]: r }))

  const H = W < 520 ? 240 : W < 900 ? 330 : 430
  const gap = W < 520 ? 8 : 14
  const rows = useMemo(() => (W ? justify(list.map(rOf), W, H, gap) : []), [list, W, ratios])

  const used = categories.filter((c) => all.some((p) => p.category === c.id))
  const soon = categories.filter((c) => !used.includes(c))

  return (
    <section className="gallery wrap" id="trabalhos">
      <div className="sec-head" data-reveal>
        <h2>Trabalhos</h2>
        <p>Assista com som. Cada vídeo aparece no formato em que foi filmado, vertical ou horizontal, sem cortes.</p>
      </div>

      <div className="chips scroll" role="tablist" aria-label="Categorias">
        <button role="tab" aria-selected={filter === 'all'} className={filter === 'all' ? 'on' : ''}
          onClick={() => setFilter('all')}>Todos <span>{all.length}</span></button>
        {used.map((c) => {
          const n = all.filter((p) => p.category === c.id).length
          return (
            <button key={c.id} role="tab" aria-selected={filter === c.id} className={filter === c.id ? 'on' : ''}
              onClick={() => setFilter(c.id)}>{c.label} <span>{n}</span></button>
          )
        })}
      </div>

      <div className="grid" ref={box}>
        {rows.map((r, ri) => (
          <div className="grid-row" key={ri} style={{ gap }}>
            {r.items.map((i) => {
              const p = list[i]
              const h = Math.round(r.h)
              return <Card key={p.id} p={p} h={h} w={Math.floor(h * rOf(p))} onOpen={onOpen} onRatio={onRatio} />
            })}
          </div>
        ))}
      </div>

      {soon.length > 0 && (
        <p className="soon">
          Também filmo <b>{soon.map((c) => c.label.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' e $1')}</b>.
          Os próximos trabalhos entram aqui em breve. <a href="#orcamento">Seu projeto pode ser o próximo.</a>
        </p>
      )}
    </section>
  )
}
