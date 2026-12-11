import { useEffect, useState } from 'react'
import { Lockup } from './Brand.jsx'
import { Menu, Close } from './Icons.jsx'

const links = [
  ['#trabalhos', 'Trabalhos'],
  ['#servicos', 'Serviços e valores'],
  ['#sobre', 'Sobre mim'],
  ['#contato', 'Contato'],
]

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setSolid(scrollY > 40)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('lock', open)
  }, [open])

  return (
    <header className={`top ${solid ? 'solid' : ''} ${open ? 'open' : ''}`}>
      <a href="#inicio" className="top-logo" aria-label="DAVI FILMS, início" onClick={() => setOpen(false)}>
        <Lockup size={30} />
      </a>
      <nav className="top-nav" aria-label="Principal">
        {links.map(([h, l]) => (
          <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>
        ))}
      </nav>
      <a href="#orcamento" className="btn btn-amber btn-sm top-cta" onClick={() => setOpen(false)}>Orçamento</a>
      <button className="icon-btn top-menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <Close /> : <Menu />}
      </button>
    </header>
  )
}
