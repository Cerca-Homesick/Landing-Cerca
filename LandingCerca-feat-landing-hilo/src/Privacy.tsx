import { useEffect } from 'react'
import { BRAND_NAME } from './brand'
import { useLang } from './i18n'
import './Eula.css'

// Política de privacidad de la app (App Store la pide). Si cambia lo que la app recoge,
// actualiza esto y la fecha. Pendiente: revisión legal.
const CONTACT = 'cercahomesick@gmail.com'
const CONTROLLER = 'Arnoldo Marcelo Sias Saucedo'

type Section = { title: string; body: string[] }

const PRIVACY: Record<'es' | 'en', { title: string; updated: string; back: string; other: string; intro: string; sections: Section[]; contact: string }> = {
  es: {
    title: 'Política de privacidad',
    updated: 'Actualizada el 8 de diciembre de 2026',
    back: '← Volver al inicio',
    other: 'English',
    intro: `${BRAND_NAME}: Homesick es una app para iPhone para mandarle las pequeñas cosas de tu día a las personas que quieres y que están lejos. Esta página explica qué datos usa la app, dónde se guardan y qué puedes hacer con ellos.`,
    sections: [
      { title: 'Quién es responsable', body: [`${CONTROLLER}, con domicilio en México, es el responsable de tus datos personales.`] },
      {
        title: 'Qué datos usa la app',
        body: [
          'Tu cuenta: tu nombre, tu correo y un identificador de usuario, que recibimos al entrar con Apple o con Google.',
          'Tu código de invitación, con tu nombre, para que otra persona pueda conectar contigo. Mientras una invitación está pendiente se guarda la solicitud entre las dos personas; se borra al aceptarla o rechazarla.',
          'Lo que creas y mandas: fotos, videos, notas de voz, textos, cuadernos y tu foto de perfil.',
          'Tu ubicación aproximada (la ciudad), solo si das permiso, para mostrarte en el mapa de tus amigos. Es opcional.',
          'Una verificación de tu dispositivo (Firebase App Check con App Attest o DeviceCheck de Apple), para que solo la app de verdad pueda usar el servicio.',
        ],
      },
      {
        title: 'Dónde se guardan',
        body: [
          `Tus cartas, cuadernos, fotos, videos, notas de voz y tu perfil se guardan en tu propio iCloud (CloudKit de Apple). Solo los ven las personas con las que conectas en ${BRAND_NAME}.`,
          'Tu sesión, tu código de invitación y las solicitudes pendientes se guardan en Google Firebase (Authentication y Firestore).',
        ],
      },
      {
        title: 'Permisos del iPhone',
        body: [
          'Cámara y micrófono: para capturar fotos, videos y notas de voz. Fotos: eliges tú qué imágenes compartir; la app no ve tu biblioteca completa. Ubicación: opcional y aproximada.',
          'Puedes negar cualquier permiso y seguir usando la app. Cada uno se puede cambiar en Ajustes.',
        ],
      },
      {
        title: 'Lo que no hacemos',
        body: [
          'No mostramos publicidad, no te rastreamos entre apps o sitios y no vendemos ni cedemos tus datos. La app no usa herramientas de analítica.',
        ],
      },
      {
        title: 'Con quién se comparten',
        body: [
          'Con las personas con las que conectas: ven lo que les mandas, tu nombre, tu foto de perfil y tu ciudad si la compartes.',
          'Con los servicios que hacen funcionar la app: Apple (iCloud, Sign in with Apple, App Attest) y Google (Firebase y el inicio de sesión con Google). Pueden tratar datos fuera de México, con las garantías que exige la ley.',
        ],
      },
      {
        title: 'Cuánto tiempo',
        body: [
          'Mientras tengas tu cuenta. Un envío que no se entrega en 30 días se borra.',
          'Al borrar tu cuenta se borran tus datos de iCloud de la app, tu código, tus solicitudes y tu cuenta. Las cartas que ya recibieron tus amigos siguen en sus teléfonos, solo para leer.',
        ],
      },
      {
        title: 'Borrar tu cuenta',
        body: ['En la app: Perfil → Editar perfil → Eliminar cuenta. También puedes escribirnos y la borramos por ti.'],
      },
      {
        title: 'Tus derechos',
        body: [
          'Puedes pedir acceso a tus datos, corregirlos, borrarlos, oponerte a su uso, limitarlo, llevártelos y retirar tu consentimiento (derechos ARCO en México). Respondemos en un plazo máximo de un mes.',
          'Si crees que tus datos no se trataron bien, puedes presentar una reclamación ante la autoridad de protección de datos de tu país.',
        ],
      },
      { title: 'Menores de edad', body: [`${BRAND_NAME} no está dirigida a menores de 13 años.`] },
      { title: 'Cambios', body: ['Si cambia lo que la app recoge, actualizamos esta página y su fecha. Si el cambio es importante, te avisamos en la app.'] },
    ],
    contact: 'Para cualquier pregunta o para ejercer tus derechos, escribe a',
  },
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 8, 2026',
    back: '← Back to home',
    other: 'Español',
    intro: `${BRAND_NAME}: Homesick is an iPhone app for sending the small things of your day to the people you love who live far away. This page explains what data the app uses, where it is stored and what you can do about it.`,
    sections: [
      { title: 'Who is responsible', body: [`${CONTROLLER}, based in Mexico, is the controller of your personal data.`] },
      {
        title: 'What data the app uses',
        body: [
          'Your account: your name, your email address and a user identifier, which we receive when you sign in with Apple or Google.',
          'Your invite code, with your name, so someone can connect with you. While an invitation is pending, the request between the two people is stored; it is deleted when accepted or declined.',
          'What you create and send: photos, videos, voice notes, text, notebooks and your profile photo.',
          'Your approximate location (your city), only if you allow it, to show you on your friends’ map. It is optional.',
          'A check of your device (Firebase App Check with Apple’s App Attest or DeviceCheck), so only the genuine app can use the service.',
        ],
      },
      {
        title: 'Where it is stored',
        body: [
          `Your letters, notebooks, photos, videos, voice notes and profile are stored in your own iCloud (Apple CloudKit). Only the people you connect with on ${BRAND_NAME} can see them.`,
          'Your session, your invite code and pending requests are stored in Google Firebase (Authentication and Firestore).',
        ],
      },
      {
        title: 'iPhone permissions',
        body: [
          'Camera and microphone: to capture photos, videos and voice notes. Photos: you pick which images to share; the app never sees your whole library. Location: optional and approximate.',
          'You can decline any permission and keep using the app. Each one can be changed in Settings.',
        ],
      },
      {
        title: 'What we don’t do',
        body: ['We show no ads, we don’t track you across apps or websites, and we don’t sell or hand over your data. The app uses no analytics tools.'],
      },
      {
        title: 'Who it is shared with',
        body: [
          'The people you connect with: they see what you send them, your name, your profile photo and your city if you share it.',
          'The services that run the app: Apple (iCloud, Sign in with Apple, App Attest) and Google (Firebase and Google Sign-In). They may process data outside Mexico, with the safeguards the law requires.',
        ],
      },
      {
        title: 'How long',
        body: [
          'For as long as you keep your account. Anything not delivered within 30 days is deleted.',
          'Deleting your account deletes the app’s data in your iCloud, your invite code, your requests and your account. Letters your friends already received stay on their phones, read-only.',
        ],
      },
      {
        title: 'Deleting your account',
        body: ['In the app: Profile → Edit profile → Delete account. You can also email us and we will delete it for you.'],
      },
      {
        title: 'Your rights',
        body: [
          'You can ask to access, correct or delete your data, object to or restrict its use, take it with you, and withdraw your consent. We reply within one month.',
          'If you think your data was mishandled, you can complain to the data protection authority in your country.',
        ],
      },
      { title: 'Children', body: [`${BRAND_NAME} is not directed at children under 13.`] },
      { title: 'Changes', body: ['If what the app collects changes, we update this page and its date. If the change is significant, we tell you in the app.'] },
    ],
    contact: 'For any question or to exercise your rights, write to',
  },
}

export default function Privacy() {
  const { lang, setLang } = useLang()
  const t = PRIVACY[lang]

  useEffect(() => {
    document.title = `${BRAND_NAME} · ${t.title}`
    window.scrollTo(0, 0)
  }, [t.title])

  return (
    <div className="eula-wrap">
      <header className="eula-header">
        <a href="/" className="eula-logo">{BRAND_NAME}</a>
        <a href="/" className="eula-back">{t.back}</a>
      </header>

      <main className="eula-card">
        <h1>{t.title}</h1>
        <p className="eula-updated">{t.updated}</p>
        <p>
          <button type="button" className="eula-back" lang={lang === 'es' ? 'en' : 'es'} onClick={() => setLang(lang === 'es' ? 'en' : 'es')}>
            {t.other}
          </button>
        </p>
        <p>{t.intro}</p>

        {t.sections.map(({ title, body }) => (
          <section key={title}>
            <h2>{title}</h2>
            {body.length > 1 ? <ul>{body.map((p) => <li key={p}>{p}</li>)}</ul> : <p>{body[0]}</p>}
          </section>
        ))}

        <h2>{lang === 'es' ? 'Contacto' : 'Contact'}</h2>
        <p>
          {t.contact} <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
        </p>

        <div className="eula-stripe" aria-hidden="true" />
      </main>
    </div>
  )
}
