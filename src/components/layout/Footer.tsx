import { isEnglish } from '@/content/restaurant';
import { APP_CONFIG } from '@/config/app';

export default function Footer() {
  return (
    <footer className="wrap footer">
      <a className="booking-call" href="tel:+390444490009" aria-label={isEnglish ? "Call to book" : "Chiama per prenotare"}>
        <svg width="26" height="26" fill="currentColor" aria-hidden="true"><use href="#material-phone" /></svg>
      </a>
      <div className="footer-identity" data-scroll-reveal="content">
        <img src="/assets/logo-capuleti.png" alt={APP_CONFIG.name} width={105} height={104} />
        <address>Largo Vittorio Boschetti, 9<br />36075 Montecchio Maggiore (VI)</address>
        <p className="footer-brand">{APP_CONFIG.name}</p>
        <p>{isEnglish ? "Giuseppe Innamorato’s restaurant and pizzeria" : "Ristorante e pizzeria di Giuseppe Innamorato"}</p>
      </div>
      <nav className="footer-group" aria-labelledby="footer-visit-title">
        <h2 id="footer-visit-title">{isEnglish ? "Visit the restaurant" : "Visita il ristorante"}</h2>
        <div className="footer-items"><a href="tel:+390444490009">{"+39 0444 490009"}</a><a href="#visita">{isEnglish ? "Hours and directions" : "Orari e contatti"}</a><a className="footer-secondary" href="#chi-siamo">{isEnglish ? "About us" : "Chi siamo"}</a><a className="footer-secondary" href="#recensioni">{isEnglish ? "Reviews" : "Recensioni"}</a><a className="back-to-top" href="#inizio" aria-label={isEnglish ? "Back to top" : "Torna su"}><span>{isEnglish ? "Back to top" : "Torna su"}</span></a></div>
      </nav>
      <nav className="footer-group" data-scroll-reveal="content" aria-labelledby="footer-social-title">
        <h2 id="footer-social-title">{isEnglish ? "Social and delivery" : "Social e consegna"}</h2>
        <div className="footer-items"><a href="https://www.facebook.com/icapuleti/">{"Facebook"}</a><a href="https://www.instagram.com/ristorantepizzeriaicapuleti/">{"Instagram"}</a><a href={isEnglish ? "https://deliveroo.it/en/menu/vicenza/montecchio-maggiore/i-capuleti" : "https://deliveroo.it/it/menu/vicenza/montecchio-maggiore/i-capuleti"}>{"Deliveroo"}</a></div>
      </nav>
    </footer>
  );
}
