import { useEffect, useRef, useState } from 'react'
import { Album } from './components/Album'
import { Envelope } from './components/Envelope'
import { Flight } from './components/Flight'
import { Letter } from './components/Letter'
import { Pigeon } from './components/Pigeon'
import { Postmark } from './components/Postmark'
import { Stamp } from './components/Stamp'
import { WaitlistButton, WaitlistProvider } from './components/Waitlist'
import { BRAND_NAME } from './config'
import { DISTANCE, STATIONS } from './content'
import { LANGS, useCopy, useLang } from './i18n'

const TEAM = [
  { name: 'Nancy Silva', linkedin: 'https://www.linkedin.com/in/nancysilvaalvarez/' },
  { name: 'Alexa Carvajal', linkedin: 'https://www.linkedin.com/in/alexa-lara-carvajal/' },
  { name: 'Marcelo Sias', linkedin: 'https://www.linkedin.com/in/marcelo-sias/' },
  { name: 'Joseph Ortega', linkedin: 'https://www.linkedin.com/in/josephortega76543/' },
]

export default function App({ confirmed = false }: { confirmed?: boolean }) {
  const { lang } = useLang()
  const t = useCopy()

  return (
    <WaitlistProvider initialConfirmed={confirmed}>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <header className="wrap site-header">
        <a className="wordmark" href="#main" aria-label={t.home}>
          {BRAND_NAME}
        </a>
        <div className="site-header__end">
          <LangSwitch />
          <WaitlistButton location="header" variant="small">
            {t.headerCta}
          </WaitlistButton>
        </div>
      </header>
      {/* Al cambiar de idioma se vuelve a montar el vuelo: la ruta se recalcula sobre el texto nuevo. */}
      <Journey key={lang} />
    </WaitlistProvider>
  )
}

function LangSwitch() {
  const { lang, setLang } = useLang()
  const t = useCopy()
  return (
    <div className="lang-switch" role="group" aria-label={t.lang.label}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-label={t.lang[l]}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

const CLOUDS = [
  { top: '2%', left: '-9%', width: '17vw' },
  { top: '24%', left: '91%', width: '15vw' },
  { top: '47%', left: '-7%', width: '14vw' },
  { top: '70%', left: '90%', width: '18vw' },
]

function Clouds() {
  return (
    <div className="clouds" aria-hidden="true">
      {CLOUDS.map((style) => (
        <svg key={style.top} viewBox="0 0 320 110" style={style}>
          <path d="M28 104c-24 0-34-27-14-38 2-24 34-33 50-17C76 18 124 8 150 34c18-22 64-16 72 14 20-12 52-2 54 22 26 2 34 34 6 34z" />
        </svg>
      ))}
    </div>
  )
}

function Journey() {
  const journeyRef = useRef<HTMLElement>(null)
  const ticketRef = useRef<HTMLDivElement>(null)

  // Botón flotante: aparece cuando el del inicio sale de pantalla y se esconde frente al sobre final.
  const [floatingCta, setFloatingCta] = useState(false)
  useEffect(() => {
    // Se esconde mientras se ve otro botón de la lista o el pie (no tapa los enlaces).
    const targets = [...document.querySelectorAll('main .btn--primary, .ticket, .footer')]
    const seen = new Map<Element, boolean>(targets.map((el) => [el, el.matches('.hero *')]))
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) seen.set(e.target, e.isIntersecting)
      setFloatingCta(![...seen.values()].some(Boolean))
    })
    for (const el of seen.keys()) io.observe(el)
    return () => io.disconnect()
  }, [])

  // El botón final late una sola vez cuando el sobre entra en pantalla.
  useEffect(() => {
    const ticket = ticketRef.current
    if (!ticket) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      ticket.classList.add('is-seen')
      io.disconnect()
    }, { threshold: 0.6 })
    io.observe(ticket)
    return () => io.disconnect()
  }, [])
  const t = useCopy()

  return (
    <>
      <main id="main" className="journey" ref={journeyRef}>
        <Flight rootRef={journeyRef} />

        <section className="wrap hero" aria-labelledby="hero-title">
          <div className="hero__text">
            <h1 id="hero-title">
              <span className="display">{t.hero.title}</span>
              <em className="turn">{t.hero.turn}</em>
            </h1>
            <div className="cta-row">
              <WaitlistButton location="hero">{t.hero.cta}</WaitlistButton>
              <p className="cta-note">{t.hero.ctaNote}</p>
            </div>
          </div>
          <div className="hero__stage">
            <div className="hero__home" data-home />
            <p className="tag tag--butter hero__from">
              <span className="pin" data-origin aria-hidden="true" />
              {t.hero.from} <span>{t.hero.fromTime}</span>
            </p>
            <p className="tag hero__to">
              <span className="node" data-sign aria-hidden="true" />
              {t.hero.to} <span>{t.hero.toTime}</span>
            </p>
          </div>
        </section>

        <div className="sky">
          <Clouds />

          <section className="scene" data-scene="left" data-open aria-labelledby="day-title">
            <div className="wrap">
              <div className="scene__body">
                <h2 id="day-title" className="line">
                  {t.day}
                </h2>
                <ul className="pile">
                  {STATIONS.map((s) => (
                    <li key={s.id} data-fill>
                      <Stamp art={s.art} tone={s.tone} tilt={s.tilt} alt={t.art[s.art]} />
                      <p className="hand pile__note">{t.stations[s.id]}</p>
                    </li>
                  ))}
                </ul>
                <div className="park" data-park />
              </div>
            </div>
          </section>

          <section className="scene" data-scene="right" aria-labelledby="letter-title">
            <div className="wrap">
              <div className="scene__body">
                <h2 id="letter-title" className="line">
                  {t.letter.line}
                </h2>
                <span className="demo-tag">{t.letter.sample}</span>
                <Letter />
              </div>
            </div>
          </section>

          <section className="scene" data-scene="left" data-seal aria-labelledby="seal-title">
            <div className="wrap">
              <div className="scene__body">
                <h2 id="seal-title" className="line">
                  {t.seal.line}
                </h2>
                <div className="park" data-park />
                {/* Con "reducir movimiento" el sobre no viaja: aquí se ve ya sellado. */}
                <div className="seal-still" aria-hidden="true">
                  <Envelope state="closed" />
                </div>
                <div className="ask">
                  <WaitlistButton location="seal">{t.seal.cta}</WaitlistButton>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="dusk">
          <section className="scene" data-scene="right" aria-label={`${DISTANCE} ${t.distance.km}`}>
            <div className="wrap">
              <div className="scene__body">
                <p className="luggage">
                  <span className="distance__km">
                    {DISTANCE} {t.distance.km}
                  </span>
                  <span className="hand luggage__rest">{t.distance.rest}</span>
                </p>
                <div className="park" data-park />
              </div>
            </div>
          </section>

          <section className="arrival" aria-label={t.arrival.done}>
            <div className="landed" data-landed>
              <Envelope state="open" stamps={3} />
              <Pigeon pose="happy" className="landed__pigeon" alt={t.arrival.pigeon} />
            </div>
            <span className="pin arrival__pin" data-arrival aria-hidden="true" />
            <p className="tag arrival__tag">
              {t.hero.to} <span>{t.hero.toTime}</span>
            </p>
            <p className="hand arrival__done">{t.arrival.done}</p>
          </section>
        </div>

        <div className="night">
          <section className="wrap keep" aria-labelledby="album-title">
            <h2 id="album-title" className="line">
              {t.album.line}
            </h2>
            <Album />
          </section>

          <section className="wrap destination" aria-labelledby="final-title">
            <div className="ticket" ref={ticketRef}>
              <h2 id="final-title" className="line">
                {t.final.line}
              </h2>
              <WaitlistButton location="final" variant="final">
                {t.final.cta}
                <span className="btn__arrow" aria-hidden="true">→</span>
              </WaitlistButton>
              <p className="ticket__note">{t.final.note}</p>
              <div className="ticket__postmark" aria-hidden="true">
                <Postmark ring={t.final.postmarkRing} center={t.final.postmarkCenter} />
              </div>
            </div>
          </section>

        </div>
      <div className={`floating-cta${floatingCta ? ' is-shown' : ''}`} inert={!floatingCta}>
        <WaitlistButton location="floating" variant="final">
          {t.final.cta}
          <span className="btn__arrow" aria-hidden="true">→</span>
        </WaitlistButton>
      </div>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer__card">
            <div className="footer__note">
              <p className="footer__signoff">{t.footer.signoff}</p>
              <p className="footer__names">
                {t.footer.creditLead}{' '}
                {TEAM.map(({ name, linkedin }, i) => (
                  <span key={name}>
                    {i > 0 && (i === TEAM.length - 1 ? ` ${t.footer.creditAnd} ` : ', ')}
                    <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${t.footer.linkedinOf} ${name}`}>{name}</a>
                  </span>
                ))}
              </p>
              <p className="footer__ps">
                {t.contact.ps}{' '}
                <a href={`mailto:${t.contact.email}`}>{t.contact.email}</a>
              </p>
              <p className="footer__copyright">
                <span>{t.footer.copyrightFirst}</span>
                <span>{t.footer.copyrightSecond}</span>
              </p>
            </div>
            <div className="footer__address">
              <div className="footer__mark" aria-hidden="true">
                <Postmark ring={t.footer.postmarkRing} center={BRAND_NAME} />
              </div>
              <nav className="footer__links" aria-label={t.footer.navigation}>
                <a href="/eula">{t.footer.eula}</a>
                <a href="/support">{t.footer.support}</a>
                <a href="/privacy">{t.footer.privacy}</a>
              </nav>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
