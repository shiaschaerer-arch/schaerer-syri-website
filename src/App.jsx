import { useState } from 'react';
import SplitText from './components/reactbits/SplitText.jsx';
import AnimatedContent from './components/reactbits/AnimatedContent.jsx';
import SpotlightCard from './components/reactbits/SpotlightCard.jsx';
import useSmoothScroll from './useSmoothScroll.js';

// Platzhalter: hier eure echten Daten eintragen.
const KONTAKT = {
  telefon: 'Telefonnummer',
  email: 'E-Mail-Adresse',
  region: 'Region'
};

const ANGEBOT = [
  {
    titel: 'Für Baufirmen',
    text: 'Ihre Fachleute sollen bauen, nicht Schutt schleppen. Wir übernehmen die Räumung, damit Ihre Baustelle schneller fertig wird.',
    punkte: ['Zwischen- und Schlussräumung', 'Abfälle getrennt und korrekt entsorgt', 'Kurzfristige Einsätze auf Abruf']
  },
  {
    titel: 'Für Privatpersonen',
    text: 'Nach Umzug, Erbschaft oder einfach zu viel Zeug: Wir räumen Wohnung, Haus, Keller oder Estrich komplett.',
    punkte: ['Kostenlose Besichtigung', 'Verbindlicher Fixpreis', 'Besenreine Übergabe']
  }
];

const ABLAUF = [
  { titel: 'Anfragen', text: 'Per Telefon, WhatsApp oder Formular.' },
  { titel: 'Besichtigen', text: 'Wir schauen es uns an und nennen einen Fixpreis.' },
  { titel: 'Räumen', text: 'Am vereinbarten Termin, inklusive Entsorgung.' },
  { titel: 'Übergeben', text: 'Besenrein und fertig.' }
];

function Platzhalter({ children }) {
  return <span className="ph">{children}</span>;
}

function Kontaktformular() {
  const [meldung, setMeldung] = useState('');

  const senden = event => {
    event.preventDefault();
    const daten = new FormData(event.currentTarget);
    if (!String(daten.get('name')).trim() || !String(daten.get('telefon')).trim()) {
      setMeldung('Bitte Name und Telefonnummer angeben.');
      return;
    }
    // TODO: an einen Formular-Dienst anbinden, sobald Domain und Hosting stehen.
    setMeldung('Danke! Das Formular ist noch nicht angebunden, die Anfrage wurde nicht verschickt.');
  };

  return (
    <form onSubmit={senden} noValidate>
      <label>
        Name
        <input type="text" name="name" autoComplete="name" required />
      </label>
      <label>
        Telefon
        <input type="tel" name="telefon" autoComplete="tel" required />
      </label>
      <label className="full">
        Was soll geräumt werden?
        <textarea name="nachricht" />
      </label>
      <div className="full">
        <button className="btn btn-primary" type="submit">
          Anfrage senden
        </button>
      </div>
      {meldung && <p className="sent">{meldung}</p>}
    </form>
  );
}

export default function App() {
  const scrollTo = useSmoothScroll();

  return (
    <>
      <header className="top">
        <div className="wrap">
          <a className="logo" href="#start" onClick={e => scrollTo(e, 'start')}>
            SCHÄRER <span>&amp;</span> SYRI
          </a>
          <nav className="main" aria-label="Hauptnavigation">
            <a href="#angebot" onClick={e => scrollTo(e, 'angebot')}>Angebot</a>
            <a href="#ablauf" onClick={e => scrollTo(e, 'ablauf')}>Ablauf</a>
            <a href="#kontakt" onClick={e => scrollTo(e, 'kontakt')}>Kontakt</a>
          </nav>
          <a className="btn btn-primary" href="#kontakt" onClick={e => scrollTo(e, 'kontakt')}>
            Offerte anfragen
          </a>
        </div>
      </header>

      <main id="start">
        <section className="hero">
          <div className="wrap">
            <p className="eyebrow">
              Entrümpelung &amp; Baustellenräumung · <Platzhalter>{KONTAKT.region}</Platzhalter>
            </p>
            <h1>
              <SplitText text="Ihre Fachkräfte bauen." tag="span" textAlign="left" trigger="load" delay={30} duration={1} />{' '}
              <SplitText
                text="Wir räumen."
                tag="span"
                textAlign="left"
                trigger="load"
                delay={30}
                duration={1}
                className="accent"
              />
            </h1>
            <AnimatedContent trigger="mount" distance={20} delay={0.6} duration={0.8}>
              <p className="lead">Wir räumen Baustellen, Wohnungen und Häuser. Schnell, sauber und zum Fixpreis.</p>
              <a className="btn btn-primary" href="#kontakt" onClick={e => scrollTo(e, 'kontakt')}>
                Kostenlose Offerte
              </a>
            </AnimatedContent>
          </div>
        </section>

        <section id="angebot">
          <div className="wrap">
            <AnimatedContent distance={40} className="sec-head">
              <p className="eyebrow">Angebot</p>
              <h2>Wir machen Platz.</h2>
            </AnimatedContent>
            <div className="split">
              {ANGEBOT.map((a, i) => (
                <AnimatedContent key={a.titel} distance={50} delay={i * 0.12}>
                  <SpotlightCard className="aud" theme="light" spotlightColor="#e2571b" intensity={0.5}>
                    <h3>{a.titel}</h3>
                    <p>{a.text}</p>
                    <ul>
                      {a.punkte.map(p => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </AnimatedContent>
              ))}
            </div>
          </div>
        </section>

        <section id="ablauf" className="no-top">
          <div className="wrap">
            <AnimatedContent distance={40} className="sec-head">
              <p className="eyebrow">Ablauf</p>
              <h2>So einfach geht&apos;s</h2>
            </AnimatedContent>
            <ol className="steps">
              {ABLAUF.map((s, i) => (
                <li key={s.titel}>
                  <AnimatedContent distance={30} delay={i * 0.1} className="step">
                    <span className="step-nr">{i + 1}</span>
                    <h3>{s.titel}</h3>
                    <p>{s.text}</p>
                  </AnimatedContent>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="contact-sec" id="kontakt">
          <div className="wrap">
            <AnimatedContent distance={40} className="sec-head">
              <p className="eyebrow">Kontakt</p>
              <h2>Offerte anfragen</h2>
            </AnimatedContent>
            <div className="contact">
              <div className="direct">
                <div>
                  <p className="k">Telefon und WhatsApp</p>
                  <p className="v"><Platzhalter>{KONTAKT.telefon}</Platzhalter></p>
                </div>
                <div>
                  <p className="k">E-Mail</p>
                  <p className="v"><Platzhalter>{KONTAKT.email}</Platzhalter></p>
                </div>
                <div>
                  <p className="k">Einsatzgebiet</p>
                  <p className="v"><Platzhalter>{KONTAKT.region}</Platzhalter></p>
                </div>
              </div>
              <Kontaktformular />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">© Schärer &amp; Syri Entrümpelung</div>
      </footer>
    </>
  );
}
