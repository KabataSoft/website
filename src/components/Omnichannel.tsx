import { useI18n } from '../i18n'
import Reveal from './Reveal'

const ICONS = [
  // canales
  <svg key="channels" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
    <path d="M17 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2.5L16 18h-4" />
  </svg>,
  // asistente
  <svg key="assistant" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="7" width="16" height="12" rx="3" />
    <path d="M12 7V4" />
    <circle cx="12" cy="3" r="1" />
    <circle cx="9" cy="13" r="1.2" />
    <circle cx="15" cy="13" r="1.2" />
  </svg>,
  // asesores
  <svg key="advisors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="8" r="3.2" />
    <path d="M2.8 20c.8-3.2 3.2-5 6.2-5s5.4 1.8 6.2 5" />
    <path d="M16 6.5a3 3 0 0 1 0 5.5" />
    <path d="M18 15c1.8.6 3 2.2 3.4 4.4" />
  </svg>,
  // agenda
  <svg key="calendar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
    <path d="m9 15 2 2 4-4" />
  </svg>,
  // recordatorios
  <svg key="bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15Z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </svg>,
  // reportes
  <svg key="reports" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 20V4M4 20h16" />
    <path d="M8 16v-4M12 16V8M16 16v-6" />
  </svg>,
]

export default function Omnichannel() {
  const { t } = useI18n()
  const o = t.omni

  return (
    <section className="section omni-section" id="omnicanal">
      <div className="ambient ambient--tr" aria-hidden="true" />
      <div className="container">
        <div className="omni-head">
          <Reveal>
            <p className="eyebrow">{o.eyebrow}</p>
            <h2 className="section-title">{o.title}</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="section-intro">{o.lede}</p>
            <a className="btn-primary omni-cta" href="#contacto">
              {o.cta}
            </a>
          </Reveal>
        </div>

        <Reveal>
          <ol className="omni-flow" aria-label={o.flowLabel}>
            {o.flow.map((step, i) => (
              <li key={step.title} className={i === 3 ? 'is-key' : undefined}>
                <span className="omni-dot" aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal>
          <h3 className="omni-subtitle">{o.featuresTitle}</h3>
        </Reveal>
        <div className="omni-grid">
          {o.features.map((f, i) => (
            <Reveal key={f.title} className="omni-card" as="article" delay={(i % 3) * 80}>
              <div className="service-icon" aria-hidden="true">
                {ICONS[i]}
              </div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="omni-note">
          <h4>{o.noteTitle}</h4>
          <p>{o.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
