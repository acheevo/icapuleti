import { isEnglish } from '@/content/restaurant';
import { APP_CONFIG } from '@/config/app';

function LanguageFlag({ id }: { id: 'flag-it' | 'flag-en' }) {
  return <svg className="language-flag" aria-hidden="true"><use href={`#${id}`} /></svg>;
}

function LanguageSwitch() {
  const label = isEnglish ? "Language" : "Lingua";
  const italian = <><LanguageFlag id="flag-it" /><span>{"Italiano"}</span></>;
  const english = <><LanguageFlag id="flag-en" /><span>{"English"}</span></>;
  return (
    <details className="language-switch">
      <summary title={label} aria-label={isEnglish ? "Language: English" : "Lingua: Italiano"}>
        <LanguageFlag id={isEnglish ? "flag-en" : "flag-it"} />
        <svg className="language-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </summary>
      <div className="language-options" role="group" aria-label={label}>
        {isEnglish ? (
          <>
            <a href="/" lang="it" hrefLang="it">{italian}</a>
            <span className="language-current" lang="en" aria-current="true">{english}</span>
          </>
        ) : (
          <>
            <span className="language-current" lang="it" aria-current="true">{italian}</span>
            <a href="/en.html" lang="en" hrefLang="en">{english}</a>
          </>
        )}
      </div>
    </details>
  );
}

export default function Header() {
  return (
    <>
      <header className="masthead">
        <div className="wrap masthead-inner">
          <a className="brand" href="#inizio">
            <img src="/assets/logo-capuleti.png" alt="" width={105} height={104} />
            <span><span className="brand-name">{APP_CONFIG.name}</span><span className="brand-detail">{isEnglish ? "by Giuseppe Innamorato" : "di Giuseppe Innamorato"}</span></span>
          </a>
          <nav className="nav" aria-label={isEnglish ? "Main navigation" : "Navigazione principale"}><a href="#menu">{isEnglish ? "Menu" : "Menù"}</a><a href="#chi-siamo">{isEnglish ? "About us" : "Chi siamo"}</a><a href="#visita">{isEnglish ? "Hours and location" : "Orari e contatti"}</a></nav>
          <div className="header-actions">
            <nav className="header-social" aria-label={isEnglish ? "Social and delivery" : "Social e consegna"}>
              <div className="header-social-links"><a href="https://www.facebook.com/icapuleti/" className="social-facebook" aria-label={isEnglish ? "Follow us on Facebook" : "Seguici su Facebook"}><span className="social-icon" aria-hidden="true"><svg className="brand-icon"><use href="#brand-facebook" /></svg></span><span className="social-label" aria-hidden="true"><svg className="brand-icon social-label-icon"><use href="#brand-facebook" /></svg><span className="social-label-text">{isEnglish ? "Follow us on Facebook" : "Seguici su Facebook"}</span></span></a><a href="https://www.instagram.com/ristorantepizzeriaicapuleti/" className="social-instagram" aria-label={isEnglish ? "Follow us on Instagram" : "Seguici su Instagram"}><span className="social-icon" aria-hidden="true"><svg className="brand-icon"><use href="#brand-instagram" /></svg></span><span className="social-label" aria-hidden="true"><svg className="brand-icon social-label-icon"><use href="#brand-instagram" /></svg><span className="social-label-text">{isEnglish ? "Follow us on Instagram" : "Seguici su Instagram"}</span></span></a><a href={isEnglish ? "https://deliveroo.it/en/menu/vicenza/montecchio-maggiore/i-capuleti" : "https://deliveroo.it/it/menu/vicenza/montecchio-maggiore/i-capuleti"} className="social-deliveroo" aria-label={isEnglish ? "Order on Deliveroo" : "Ordina su Deliveroo"}><span className="social-icon" aria-hidden="true"><svg className="brand-icon"><use href="#brand-deliveroo" /></svg></span><span className="social-label" aria-hidden="true"><svg className="brand-icon social-label-icon"><use href="#brand-deliveroo" /></svg><span className="social-label-text">{isEnglish ? "Order on Deliveroo" : "Ordina su Deliveroo"}</span></span></a></div>
            </nav>
            <LanguageSwitch />
          </div>
        </div>
      </header>
      <nav className="mobile-actions" aria-label={isEnglish ? "Quick actions" : "Azioni rapide"}>
        <a href="#menu">{isEnglish ? "Menu" : "Menù"}</a>
        <a href={isEnglish ? "https://deliveroo.it/en/menu/vicenza/montecchio-maggiore/i-capuleti" : "https://deliveroo.it/it/menu/vicenza/montecchio-maggiore/i-capuleti"}>{"Deliveroo"}</a>
        <LanguageSwitch />
        <a href="tel:+390444490009" aria-label={isEnglish ? "Call to book" : "Chiama per prenotare"}>{isEnglish ? "Call" : "Chiama"}</a>
      </nav>
    </>
  );
}
