import { isEnglish } from '@/content/restaurant';
import { APP_CONFIG } from '@/config/app';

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
            <details className="language-switch">
              <summary aria-label={isEnglish ? "EN, English, change language" : "IT, italiano, cambia lingua"}><svg className="language-flag" aria-hidden="true"><use href={isEnglish ? "#flag-en" : "#flag-it"} /></svg><span>{isEnglish ? "EN" : "IT"}</span><span className="language-chevron" aria-hidden="true" /></summary>
              <div className="language-options"><a href="/" lang="it" hrefLang="it" aria-current={isEnglish ? undefined : "true"}><svg className="language-flag" aria-hidden="true"><use href="#flag-it" /></svg><span>{"Italiano"}</span></a><a href="/en.html" lang="en" hrefLang="en" aria-current={isEnglish ? "true" : undefined}><svg className="language-flag" aria-hidden="true"><use href="#flag-en" /></svg><span>{"English"}</span></a></div>
            </details>
          </div>
        </div>
      </header>
      <nav className="mobile-actions" aria-label={isEnglish ? "Quick actions" : "Azioni rapide"}>
        <a href="#menu">{isEnglish ? "Menu" : "Menù"}</a>
        <a href={isEnglish ? "https://deliveroo.it/en/menu/vicenza/montecchio-maggiore/i-capuleti" : "https://deliveroo.it/it/menu/vicenza/montecchio-maggiore/i-capuleti"}>{"Deliveroo"}</a>
        <details className="language-switch">
          <summary aria-label={isEnglish ? "EN, English, change language" : "IT, italiano, cambia lingua"}><svg className="language-flag" aria-hidden="true"><use href={isEnglish ? "#flag-en" : "#flag-it"} /></svg><span>{isEnglish ? "EN" : "IT"}</span><span className="language-chevron" aria-hidden="true" /></summary>
          <div className="language-options"><a href="/" lang="it" hrefLang="it" aria-current={isEnglish ? undefined : "true"}><svg className="language-flag" aria-hidden="true"><use href="#flag-it" /></svg><span>{"Italiano"}</span></a><a href="/en.html" lang="en" hrefLang="en" aria-current={isEnglish ? "true" : undefined}><svg className="language-flag" aria-hidden="true"><use href="#flag-en" /></svg><span>{"English"}</span></a></div>
        </details>
        <a href="tel:+390444490009" aria-label={isEnglish ? "Call to book" : "Chiama per prenotare"}>{isEnglish ? "Call" : "Chiama"}</a>
      </nav>
    </>
  );
}
