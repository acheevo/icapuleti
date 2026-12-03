import { isEnglish } from '@/content/restaurant';

export default function Hero() {
  return (
    <div className="opening">
      <section className="wrap hero" aria-labelledby="titolo">
        <div className="quick-info quick-info-mobile" role="group" aria-label={isEnglish ? "Plan your visit" : "Informazioni per la visita"}><a href={"https://www.google.com/maps/dir/?api=1&destination=I%20Capuleti%2C%20Largo%20Vittorio%20Boschetti%209%2C%2036075%20Montecchio%20Maggiore%20VI"}><svg className="icon" aria-hidden="true"><use href="#pin" /></svg>{"Largo Vittorio Boschetti, 9"}</a><a href="#orari">{isEnglish ? "Lunch and dinner hours" : "Orari di pranzo e cena"}</a></div>
        <div className="hero-copy">
          <h1 id="titolo">{isEnglish ? "Sit down and" : "A tavola,"}<br /><em>{isEnglish ? "feel at home." : "come a casa."}</em></h1>
          <p>{isEnglish ? "Pizza, dishes from the Veneto and homemade desserts in Montecchio Maggiore." : "Pizza, cucina veneta e dolci fatti in casa, a Montecchio Maggiore."}</p>
          <div className="hero-actions"><a className="button button-primary" href="#menu">{isEnglish ? "Browse the menu" : "Sfoglia il menù"}</a><a className="button button-outline" href="tel:+390444490009">{isEnglish ? "Call to book" : "Chiama per prenotare"}</a></div>
          <div className="quick-info" role="group" aria-label={isEnglish ? "Plan your visit" : "Informazioni per la visita"}><a href={"https://www.google.com/maps/dir/?api=1&destination=I%20Capuleti%2C%20Largo%20Vittorio%20Boschetti%209%2C%2036075%20Montecchio%20Maggiore%20VI"}><svg className="icon" aria-hidden="true"><use href="#pin" /></svg>{"Largo Vittorio Boschetti, 9"}</a><a href="#orari">{isEnglish ? "Lunch and dinner hours" : "Orari di pranzo e cena"}</a></div>
        </div>
      </section>
      <div className="hero-backdrop">
        <img src="/assets/oven-poster.webp?v=2cba2c41" alt="" width={720} height={900} fetchPriority="high" />
        <video className="hero-video" aria-hidden="true" data-src="/assets/oven-hero.mp4" muted playsInline loop preload="none" tabIndex={-1} />
        <button className="hero-video-toggle" type="button" hidden aria-label={isEnglish ? "Play video" : "Riproduci video"} data-play={isEnglish ? "Play video" : "Riproduci video"} data-pause={isEnglish ? "Pause video" : "Metti in pausa il video"}><span className="hero-video-icon" aria-hidden="true" /></button>
      </div>
    </div>
  );
}
