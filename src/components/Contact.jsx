import { site } from '../config/site.js'
import { directLink, instagramLink, share, siteUrl } from '../lib/util.js'
import { Send, Instagram, Share, Arrow } from './Icons.jsx'
import { Symbol } from './Brand.jsx'

export default function Contact({ toast }) {
  return (
    <section className="contact" id="contato">
      <div className="wrap contact-in">
        <h2 data-reveal>Vamos filmar a sua história?</h2>
        <p data-reveal>Me chama no Direct do Instagram. Respondo pessoalmente.</p>
        <div className="contact-grid">
          <a className="c-card" href={directLink()} target="_blank" rel="noopener">
            <Send size={26} /><span><small>Direct do Instagram</small><b>Mandar mensagem</b></span><Arrow />
          </a>
          <a className="c-card" href={instagramLink()} target="_blank" rel="noopener">
            <Instagram size={26} /><span><small>Perfil no Instagram</small><b>@{site.instagram}</b></span><Arrow />
          </a>
          <a className="c-card amber" href="#orcamento">
            <Symbol size={26} dot="#F2EDE4" /><span><small>Orçamento</small><b>Solicitar orçamento</b></span><Arrow />
          </a>
          <button className="c-card" onClick={() => share(siteUrl(), `${site.brand} · ${site.name}`, toast)}>
            <Share size={26} /><span><small>Portfólio</small><b>Compartilhar</b></span><Arrow />
          </button>
        </div>
      </div>
      <footer className="foot wrap">
        <Symbol size={44} />
        <b className="foot-word">DAVI <i>films</i></b>
        <span className="foot-tag"><i /> REC · {site.tagline}</span>
        <small>© {new Date().getFullYear()} {site.name}. Todos os vídeos são trabalhos reais.</small>
      </footer>
    </section>
  )
}
