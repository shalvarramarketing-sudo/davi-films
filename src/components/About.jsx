import { site } from '../config/site.js'
import { Symbol } from './Brand.jsx'

export default function About() {
  const a = site.about
  return (
    <section className="about wrap" id="sobre">
      <figure className="about-photo" data-reveal>
        <img src={a.photo} alt={`Retrato de ${site.name}`} loading="lazy" />
        <figcaption><i /> {site.name} · {site.role}</figcaption>
      </figure>
      <div className="about-text" data-reveal>
        <h2>{a.title}</h2>
        {a.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        <ul className="skills">{a.skills.map((s) => <li key={s}>{s}</li>)}</ul>
        <ol className="steps">
          {a.steps.map((s) => (
            <li key={s.t}><Symbol size={22} /><div><b>{s.t}</b><span>{s.d}</span></div></li>
          ))}
        </ol>
      </div>
    </section>
  )
}
