# Schärer & Syri Entrümpelung – Website

Einseitige Website für Entrümpelung und Baustellenräumung.

Gebaut mit [React](https://react.dev) und [Vite](https://vite.dev), Animationen mit [GSAP](https://github.com/greensock/GSAP), sanftes Scrollen mit [Lenis](https://github.com/darkroomengineering/lenis) und Komponenten aus [React Bits](https://github.com/DavidHDev/react-bits) (SplitText, AnimatedContent, SpotlightCard, unverändert kopiert nach `src/components/reactbits/`, Lizenz liegt daneben).

## Starten

```bash
npm install
npm run dev      # Entwicklung auf http://localhost:5173
npm run build    # fertige Seite im Ordner dist/
```

## Inhalte anpassen

- Kontaktdaten und Region: Objekt `KONTAKT` oben in `src/App.jsx`
- Texte für Angebot und Ablauf: `ANGEBOT` und `ABLAUF` in `src/App.jsx`
- Farben und Schriften: `src/index.css`, Abschnitt `:root`

## Offen

- Kontaktformular an einen Dienst anbinden (z.B. Formspree oder Netlify Forms), sobald Domain und Hosting feststehen.
