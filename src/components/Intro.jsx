import { useEffect, useState } from 'react'
import { Symbol } from './Brand.jsx'
import { site } from '../config/site.js'

// Abertura cinematográfica: símbolo, REC piscando e assinatura. Aparece 1x por visita.
export default function Intro() {
  const [stage, setStage] = useState(() => {
    try {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return 'gone'
      if (sessionStorage.getItem('df-intro')) return 'gone'
    } catch {}
    return 'on'
  })

  useEffect(() => {
    if (stage !== 'on') return
    try { sessionStorage.setItem('df-intro', '1') } catch {}
    const a = setTimeout(() => setStage('out'), 2300)
    const b = setTimeout(() => setStage('gone'), 3200)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [stage])

  if (stage === 'gone') return null
  return (
    <div className={`intro ${stage}`} onClick={() => setStage('out')} aria-hidden="true">
      <div className="intro-in">
        <Symbol size={84} />
        <b className="intro-word">DAVI <i>films</i></b>
        <span className="intro-rec"><i /> REC · {site.tagline}</span>
      </div>
    </div>
  )
}
