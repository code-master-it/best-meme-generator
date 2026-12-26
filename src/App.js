import React, { useEffect, useState } from 'react';
import './App.css';
import MemeGenerator from './components/MemeGenerator';
import { Helmet } from 'react-helmet';
import { getSavedLanguage, languages, languageStorageKey, translations } from './translations';

function App() {
  const [language, setLanguage] = useState(getSavedLanguage);
  const text = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(languageStorageKey, language);
    } catch {
      // Language switching still works when browser storage is unavailable.
    }
  }, [language]);

  return (
    <div className="App">
      <Helmet>
        <title>Best Meme Generator</title>
        <meta name="description" content={text.description} />
      </Helmet>

      <nav className="top-nav" aria-label={text.navigation}>
        <a className="brand" href="#top" aria-label={`Best Meme Generator — ${text.home}`}>
          <span className="brand-mark">BMG</span>
          <span>BEST MEME GENERATOR</span>
        </a>
        <div className="nav-actions">
          <div className="nav-links">
            <a href="#maker">{text.maker}</a>
            <a href="#how-it-works">{text.howItWorks}</a>
          </div>
          <div className="language-switcher" role="group" aria-label={text.language}>
            {languages.map(({ code, flag, name }) => (
              <button key={code} type="button" className="language-button"
                aria-label={name} title={name} lang={code}
                aria-pressed={language === code} onClick={() => setLanguage(code)}>
                <span aria-hidden="true">{flag}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-orbit hero-orbit-one" aria-hidden="true">LOL</div>
          <div className="hero-orbit hero-orbit-two" aria-hidden="true">+1</div>
          <div className="hero-copy">
            <div className="eyebrow"><span></span> {text.eyebrow}</div>
            <h1 id="hero-title">{text.headline}<br /><em>{text.headlineAccent}</em></h1>
            <p>{text.heroDescription}</p>
            <a className="hero-cta" href="#maker">
              {text.start} <span aria-hidden="true">↘</span>
            </a>
          </div>

          <div className="hero-maker" id="maker">
            <MemeGenerator text={text} />
          </div>
        </section>

        <section className="ticker" aria-label={text.features}>
          <div className="ticker-track">
            {[...text.ticker, ...text.ticker.slice(0, 2)].map((item, index) => (
              <React.Fragment key={index}>
                <span aria-hidden={index >= 4 ? true : undefined}>{item}</span><b aria-hidden="true">•</b>
              </React.Fragment>
            ))}
          </div>
        </section>

        <section className="how-it-works" id="how-it-works">
          <div className="section-heading">
            <span>{text.stepsEyebrow}</span>
            <h2>{text.stepsTitle}</h2>
          </div>
          <div className="steps">
            {text.steps.map((step, index) => (
              <article key={index}>
                <span className="step-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <hr />
      <p>{text.footer}</p>
    </div>
  );
}

export default App;
