import { useEffect } from 'react'
import { BRAND_NAME } from './brand'
import { useCopy } from './i18n'
import './Eula.css'

export default function Support() {
  const t = useCopy()

  useEffect(() => {
    document.title = `${BRAND_NAME} · ${t.support.title}`
    window.scrollTo(0, 0)
  }, [t.support.title])

  return (
    <div className="eula-wrap">
      <header className="eula-header">
        <a href="/" className="eula-logo">{BRAND_NAME}</a>
        <a href="/" className="eula-back">{t.support.backToHome}</a>
      </header>

      <main className="eula-card">
        <h1>{t.support.title}</h1>
        <p>{t.support.intro}</p>

        <h2>{t.support.contactHeading}</h2>
        <p>
          {t.support.emailLead}
          <a href={`mailto:${t.support.emailAddress}?subject=${encodeURIComponent(t.support.emailSubject)}`}>
            {t.support.emailAddress}
          </a>
          {t.support.emailTail}
        </p>
        <p>{t.support.bugLead}</p>
        <ul>
          {t.support.bugDetails.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>

        <h2>{t.support.questionsHeading}</h2>
        {t.support.questions.map(({ question, answer }) => (
          <section key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </section>
        ))}

        <h2>{t.support.termsHeading}</h2>
        <p>
          {t.support.termsLead}
          <a href="/eula">{t.support.termsLink}</a>
          {t.support.termsTail}
        </p>

        <div className="eula-stripe" aria-hidden="true" />
      </main>
    </div>
  )
}
