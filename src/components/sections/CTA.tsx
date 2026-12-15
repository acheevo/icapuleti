import { isEnglish } from '@/content/restaurant';

export default function CTA() {
  return (
    <section className="visit" id="visita" aria-labelledby="visita-titolo">
      <div className="wrap visit-inner">
        <div className="visit-copy">
          <h2 id="visita-titolo" data-scroll-reveal="heading">{isEnglish ? "Come and see us" : "Vieni a trovarci"}</h2>
          <address data-scroll-reveal="content"><svg className="visit-icon" aria-hidden="true"><use href="#material-place" /></svg><span>{"Largo Vittorio Boschetti, 9"}<br />{"36075 Montecchio Maggiore (VI)"}</span></address>
          <h3 className="hours-title" data-scroll-reveal="content" id="orari">{isEnglish ? "Our opening hours" : "I nostri orari"}</h3>
          <dl className="hours" data-scroll-reveal="content" aria-labelledby="orari">
            <div>
              <dt>{isEnglish ? "Lunch (12:00 – 14:00)" : "Pranzo (12:00 – 14:00)"}</dt>
              <dd>{isEnglish ? "Every day except Saturday" : "Tutti i giorni tranne il sabato"}</dd>
            </div>
            <div>
              <dt>{isEnglish ? "Dinner (18:00 – 23:00)" : "Cena (18:00 – 23:00)"}</dt>
              <dd>{isEnglish ? "Every day except Tuesday" : "Tutti i giorni tranne il martedì"}</dd>
            </div>
          </dl>
          <p className="hours-note" data-scroll-reveal="content">{isEnglish ? "At lunchtime, we serve pizza on Thursdays only." : "A pranzo serviamo la pizza solo il giovedì."}</p>
          <div className="visit-actions" data-scroll-reveal="content"><a className="button button-outline" href={"https://www.google.com/maps/dir/?api=1&destination=I%20Capuleti%2C%20Largo%20Vittorio%20Boschetti%209%2C%2036075%20Montecchio%20Maggiore%20VI"}>{isEnglish ? "Get directions" : "Apri le indicazioni"}</a><a className="text-link" href="tel:+390444490009" aria-label={isEnglish ? "Call +39 0444 490009" : "Chiama +39 0444 490009"}><svg className="visit-icon" aria-hidden="true"><use href="#material-phone" /></svg>{"+39 0444 490009"}</a></div>
          <div className="takeaway" data-scroll-reveal="content">
            <h3>{isEnglish ? "Takeaway and delivery" : "Da asporto e a domicilio"}</h3>
            <p>{!isEnglish && "Per l’asporto, "}<a href="tel:+390444490009">{isEnglish ? "Call us" : "chiamaci"}</a>{isEnglish ? " to order a takeaway. For delivery, " : ". Per la consegna a domicilio, "}<a href={isEnglish ? "https://deliveroo.it/en/menu/vicenza/montecchio-maggiore/i-capuleti" : "https://deliveroo.it/it/menu/vicenza/montecchio-maggiore/i-capuleti"}>{isEnglish ? "order on Deliveroo" : "ordina su Deliveroo"}</a>{"."}</p>
          </div>
        </div>
        <figure className="visit-figure" data-scroll-reveal="media">
          <img src="/assets/sala.webp?v=3eb4c59a" alt={isEnglish ? "The I Capuleti dining room with set tables and white curtains" : "Sala da pranzo di I Capuleti con tavoli apparecchiati e tende bianche"} width={680} height={453} loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  );
}
