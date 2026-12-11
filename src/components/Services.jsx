import { useEffect, useMemo, useRef, useState } from 'react'
import { services, pricingNote } from '../config/services.js'
import { site } from '../config/site.js'
import { brl, directLink, copyText, store } from '../lib/util.js'
import { Plus, Minus, Send } from './Icons.jsx'

const groups = [...new Set(services.map((s) => s.group))]

export default function Services({ cart, setCart, toast }) {
  const [form, setForm] = useState(() => store.get('df-form', { nome: '', cidade: '', data: '', obs: '' }))
  const [barOn, setBarOn] = useState(false)
  const sec = useRef()
  const sum = useRef()

  useEffect(() => store.set('df-form', form), [form])

  // barra fixa no celular enquanto a pessoa monta o orçamento
  useEffect(() => {
    let inSec = false, sumVis = false
    const upd = () => setBarOn(inSec && !sumVis)
    const a = new IntersectionObserver(([e]) => { inSec = e.isIntersecting; upd() })
    const b = new IntersectionObserver(([e]) => { sumVis = e.isIntersecting; upd() })
    a.observe(sec.current); b.observe(sum.current)
    return () => { a.disconnect(); b.disconnect() }
  }, [])

  const items = services.filter((s) => cart[s.id] > 0)
  const total = items.reduce((t, s) => t + s.price * cart[s.id], 0)
  const count = items.reduce((t, s) => t + cart[s.id], 0)

  const qty = (id, d) => setCart((c) => {
    const n = Math.max(0, Math.min(99, (c[id] || 0) + d))
    const next = { ...c, [id]: n }
    if (!n) delete next[id]
    return next
  })

  const message = useMemo(() => {
    const L = [`Olá, ${site.name.split(' ')[0]}! Vi seu portfólio e quero um orçamento.`, '']
    if (items.length) {
      items.forEach((s) => L.push(`• ${cart[s.id]}× ${s.name}: ${brl(s.price * cart[s.id])}`))
      L.push('', `Estimativa inicial: ${brl(total)}`)
    } else L.push('Ainda não sei qual serviço escolher.')
    if (form.nome) L.push(`Nome: ${form.nome}`)
    if (form.cidade) L.push(`Cidade: ${form.cidade}`)
    if (form.data) L.push(`Data ou prazo: ${form.data}`)
    if (form.obs) L.push('', form.obs)
    return L.join('\n')
  }, [cart, form])

  const field = (k) => ({ value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })

  return (
    <section className="services" id="servicos" ref={sec}>
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <h2>Serviços e valores</h2>
          <p>Preços pensados para negócios de cidades pequenas. Escolha os serviços, ajuste as quantidades e me envie o orçamento pelo Direct do Instagram.</p>
        </div>

        <div className="svc-layout">
          <div className="svc-list">
            {groups.map((g) => (
              <div key={g} className="svc-group">
                <h3>{g}</h3>
                {services.filter((s) => s.group === g).map((s) => {
                  const n = cart[s.id] || 0
                  return (
                    <div key={s.id} className={`svc ${n ? 'on' : ''}`}>
                      <button className="svc-main" onClick={() => qty(s.id, n ? -n : 1)} aria-pressed={!!n}>
                        <span className="svc-name">{s.name}</span>
                        <span className="svc-desc">{s.desc}</span>
                      </button>
                      <div className="svc-price">
                        <small>a partir de</small>
                        <b>{brl(s.price)}</b>
                        <small>{s.unit}</small>
                      </div>
                      <div className="stepper" aria-label={`Quantidade de ${s.name}`}>
                        <button onClick={() => qty(s.id, -1)} disabled={!n} aria-label="Diminuir"><Minus size={16} /></button>
                        <output aria-live="polite">{n}</output>
                        <button onClick={() => qty(s.id, 1)} aria-label="Aumentar"><Plus size={16} /></button>
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
            <p className="note">{pricingNote}</p>
          </div>

          <aside className="summary" id="orcamento" ref={sum}>
            <h3>Seu orçamento</h3>
            {items.length ? (
              <ul className="sum-items">
                {items.map((s) => (
                  <li key={s.id}><span>{cart[s.id]}× {s.name}</span><b>{brl(s.price * cart[s.id])}</b></li>
                ))}
              </ul>
            ) : (
              <p className="sum-empty">Toque nos serviços ao lado para montar uma estimativa. Se preferir, só me conte a ideia abaixo.</p>
            )}
            <div className="sum-total">
              <span>Estimativa inicial</span>
              <b>{brl(total)}</b>
            </div>
            <div className="form">
              <label>Seu nome<input {...field('nome')} autoComplete="name" /></label>
              <label>Cidade<input {...field('cidade')} autoComplete="address-level2" /></label>
              <label>Data ou prazo<input {...field('data')} placeholder="Ex.: sábado, 20/12" /></label>
              <label>Conte sua ideia<textarea rows="3" {...field('obs')} placeholder="O que você quer mostrar no vídeo?" /></label>
            </div>
            <a className="btn btn-amber btn-block" href={directLink()} target="_blank" rel="noopener"
              onClick={async () => {
                const ok = await copyText(message)
                toast(ok ? 'Orçamento copiado. No Direct, é só colar e enviar.' : 'Abra a mensagem abaixo, copie e cole no Direct.')
              }}>
              <Send /> Copiar orçamento e abrir o Direct
            </a>
            <p className="sum-help">O texto do orçamento é copiado e o Direct de @{site.instagram} abre em seguida. É só colar e enviar.</p>
            <details className="sum-msg">
              <summary>Ver mensagem</summary>
              <pre>{message}</pre>
            </details>
            {items.length > 0 && <button className="link-btn" onClick={() => setCart({})}>Limpar seleção</button>}
          </aside>
        </div>
      </div>

      <div className={`sum-bar ${barOn && count ? 'show' : ''}`} aria-hidden={!(barOn && count)}>
        <span><small>{count} {count === 1 ? 'item' : 'itens'}</small><b>{brl(total)}</b></span>
        <a href="#orcamento" className="btn btn-amber btn-sm" tabIndex={barOn && count ? 0 : -1}>Revisar e enviar</a>
      </div>
    </section>
  )
}
