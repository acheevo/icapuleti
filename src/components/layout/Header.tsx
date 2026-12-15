import { useEffect, useRef, useState } from 'react';
import { isEnglish } from '@/content/restaurant';
import { APP_CONFIG } from '@/config/app';
import { INSTAGRAM_PROFILE_URL } from '@/content/instagram';

const facebook = 'https://www.facebook.com/icapuleti/';
const deliveroo = `https://deliveroo.it/${isEnglish ? 'en' : 'it'}/menu/vicenza/montecchio-maggiore/i-capuleti`;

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

function SectionLinks() {
  return (
    <>
      <a href="#menu">{isEnglish ? "Menu" : "Menù"}</a>
      <a href="#chi-siamo">{isEnglish ? "About us" : "Chi siamo"}</a>
      <a href="#visita">{isEnglish ? "Hours and location" : "Orari e contatti"}</a>
    </>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const closeOutside = (event: Event) => {
      if (event.target instanceof Element && !event.target.closest('.masthead')) close();
    };
    const visibility = new ResizeObserver(() => {
      if (!trigger.current?.getClientRects().length) close();
    });
    if (trigger.current) visibility.observe(trigger.current);
    document.addEventListener('click', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      visibility.disconnect();
      document.removeEventListener('click', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [open]);

  return (
    <header
      className="masthead"
      data-menu-open={open || undefined}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest('a')) setOpen(false);
      }}
    >
      <a className="delivery-banner" href={deliveroo}>
        {isEnglish ? "Order now on Deliveroo" : "Ordina ora su Deliveroo"}
      </a>
      <div className="wrap masthead-inner">
        <a className="brand" href="#inizio">
          <img src="/assets/logo-capuleti.png" alt="" width={105} height={104} />
          <span><span className="brand-name">{APP_CONFIG.name}</span><span className="brand-detail">{isEnglish ? "by Giuseppe Innamorato" : "di Giuseppe Innamorato"}</span></span>
        </a>
        <nav className="nav" aria-label={isEnglish ? "Main navigation" : "Navigazione principale"}>
          <SectionLinks />
        </nav>
        <div className="header-actions">
          <nav className="header-social" aria-label={isEnglish ? "Social and delivery shortcuts" : "Link rapidi ai social e alla consegna"}>
            <div className="header-social-links"><a href={facebook} className="social-facebook" aria-label={isEnglish ? "Follow us on Facebook" : "Seguici su Facebook"}><span className="social-icon" aria-hidden="true"><svg className="brand-icon"><use href="#brand-facebook" /></svg></span><span className="social-label" aria-hidden="true"><svg className="brand-icon social-label-icon"><use href="#brand-facebook" /></svg><span className="social-label-text">{isEnglish ? "Follow us on Facebook" : "Seguici su Facebook"}</span></span></a><a href={INSTAGRAM_PROFILE_URL} className="social-instagram" aria-label={isEnglish ? "Follow us on Instagram" : "Seguici su Instagram"}><span className="social-icon" aria-hidden="true"><svg className="brand-icon"><use href="#brand-instagram" /></svg></span><span className="social-label" aria-hidden="true"><svg className="brand-icon social-label-icon"><use href="#brand-instagram" /></svg><span className="social-label-text">{isEnglish ? "Follow us on Instagram" : "Seguici su Instagram"}</span></span></a><a href={deliveroo} className="social-deliveroo" aria-label={isEnglish ? "Order on Deliveroo" : "Ordina su Deliveroo"}><span className="social-icon" aria-hidden="true"><svg className="brand-icon"><use href="#brand-deliveroo" /></svg></span><span className="social-label" aria-hidden="true"><svg className="brand-icon social-label-icon"><use href="#brand-deliveroo" /></svg><span className="social-label-text">{isEnglish ? "Order on Deliveroo" : "Ordina su Deliveroo"}</span></span></a></div>
          </nav>
          <LanguageSwitch />
          <button
            ref={trigger}
            type="button"
            className="mobile-menu-trigger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={isEnglish ? "Navigation" : "Navigazione"}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <nav id="mobile-menu" className="mobile-menu" hidden={!open} aria-label={isEnglish ? "Main navigation" : "Navigazione principale"}>
        <SectionLinks />
        <a href={INSTAGRAM_PROFILE_URL}>Instagram</a>
        <a href={facebook}>Facebook</a>
        <a className="mobile-language" href={isEnglish ? "/" : "/en.html"} lang={isEnglish ? "it" : "en"}>
          <LanguageFlag id={isEnglish ? "flag-it" : "flag-en"} />
          {isEnglish ? "Italiano" : "English"}
        </a>
      </nav>
    </header>
  );
}
